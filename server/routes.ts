import type { Express, Request, Response } from "express";
import type { Session } from "express-session";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { and, eq, desc } from "drizzle-orm";
import * as schema from "@shared/schema";
import { z } from "zod";
import { 
  insertConversationSchema, 
  insertMessageSchema, 
  insertFormSchema, 
  insertTaskSchema,
  insertEmailAccountSchema,
  insertWhatsappAccountSchema,
  insertMessengerAccountSchema,
  insertCustomViewSchema,
  AssistantRequest,
  InsertTask,
  Task,
  EmailAccount,
  WhatsappAccount,
  MessengerAccount,
  CustomView
} from "@shared/schema";
import { processAssistantMessage, generateConversationReply, analyzeConversation } from "./ai/openai";
import { WebhookHandler } from './messaging/webhookHandler';
import { MessagingService } from './messaging/messagingService';

// Extend the Request interface to include session
declare module "express" {
  interface Request {
    session: Session & {
      userId?: number;
    }
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // All API routes should be prefixed with /api
  
  // AUTH ENDPOINTS
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
      }
      
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      
      // Set user in session
      req.session.userId = user.id;
      
      // Don't return password
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: 'Failed to logout' });
      }
      
      res.json({ message: 'Logged out successfully' });
    });
  });
  
  // Get current logged in user's info
  app.get('/api/auth/me', async (req: Request, res: Response) => {
    console.log('GET /api/auth/me - Session:', req.session);
    
    if (!req.session.userId) {
      return res.status(401).json({ message: 'Not authenticated' });
    }
    
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      // Session has user ID but user doesn't exist
      req.session.destroy(() => {});
      return res.status(401).json({ message: 'User not found' });
    }
    
    // Don't return password
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });
  
  // Debug endpoint to test session
  app.get('/api/debug/session', (req: Request, res: Response) => {
    console.log('Session debug info:', {
      sessionId: req.sessionID,
      session: req.session,
      userId: req.session.userId
    });
    
    res.json({ 
      hasSession: !!req.sessionID,
      sessionId: req.sessionID,
      userId: req.session.userId || null
    });
  });
  
  // Create a new user account
  app.post('/api/auth/register', async (req: Request, res: Response) => {
    try {
      const { username, password, displayName, email } = req.body;
      
      if (!username || !password || !displayName || !email) {
        return res.status(400).json({ message: 'All fields are required' });
      }
      
      // Check if username already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(409).json({ message: 'Username already exists' });
      }
      
      // Generate avatar initials from the display name
      const initials = displayName
        .split(' ')
        .map((part: string) => part.charAt(0))
        .slice(0, 2)
        .join('')
        .toUpperCase();
        
      // Generate a random color for the avatar background
      const colors = ["primary-200", "blue-200", "green-200", "yellow-200", "red-200", "purple-200"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      // Create the new user
      const newUser = await storage.createUser({
        username,
        password, // In a real app, we would hash the password here
        displayName,
        email,
        avatarInitials: initials,
        avatarBg: randomColor
      });
      
      // Log the user in
      req.session.userId = newUser.id;
      
      // Don't return password
      const { password: _, ...userWithoutPassword } = newUser;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  // USER ENDPOINTS
  app.get('/api/users/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }
    
    const user = await storage.getUser(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Don't return password
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });
  
  // ASSISTANT ENDPOINTS
  app.post('/api/assistant/message', async (req: Request, res: Response) => {
    try {
      const requestSchema = z.object({
        message: z.string(),
        userId: z.number()
      });
      
      const validatedData = requestSchema.parse(req.body);
      const assistantResponse = await processAssistantMessage(validatedData);
      
      // Process any actions in the response
      if (assistantResponse.actions && assistantResponse.actions.length > 0) {
        for (const action of assistantResponse.actions) {
          switch (action.type) {
            case 'create_task':
              if (action.data && action.data.title) {
                await storage.createTask({
                  userId: validatedData.userId,
                  title: action.data.title,
                  description: action.data.description || '',
                  dueDate: action.data.dueDate ? new Date(action.data.dueDate) : undefined,
                  priority: action.data.priority || 'normal',
                  isCompleted: false,
                  relatedTo: action.data.relatedTo
                });
              }
              break;
              
            case 'create_invoice':
              if (action.data && action.data.recipient) {
                await storage.createForm({
                  userId: validatedData.userId,
                  title: action.data.title || `Invoice for ${action.data.recipient}`,
                  type: 'invoice',
                  content: action.data.content || {},
                  status: action.data.status || 'draft',
                  recipient: action.data.recipient,
                  amount: action.data.amount,
                  isTemplate: false,
                  createdBy: 'ai'
                });
              }
              break;
              
            // Handle other action types as needed
          }
        }
      }
      
      res.json(assistantResponse);
      
    } catch (error) {
      console.error('Error processing assistant message:', error);
      res.status(400).json({ message: 'Invalid request' });
    }
  });
  
  app.post('/api/assistant/suggest-reply', async (req: Request, res: Response) => {
    try {
      const { conversationId } = req.body;
      if (!conversationId) {
        return res.status(400).json({ message: 'Conversation ID is required' });
      }
      
      const messages = await storage.getMessages(conversationId);
      const conversation = await storage.getConversation(conversationId);
      
      if (!conversation || messages.length === 0) {
        return res.status(404).json({ message: 'Conversation not found or empty' });
      }
      
      const formattedMessages = messages.map(msg => ({
        sender: msg.sender,
        content: msg.content
      }));
      
      const latestMessage = messages[messages.length - 1];
      if (latestMessage.sender === 'user') {
        return res.status(400).json({ message: 'The latest message is from the user, not the contact' });
      }
      
      const suggestedReply = await generateConversationReply(
        formattedMessages, 
        latestMessage.content
      );
      
      res.json({ reply: suggestedReply });
      
    } catch (error) {
      console.error('Error suggesting reply:', error);
      res.status(500).json({ message: 'Failed to generate reply suggestion' });
    }
  });
  
  // CONVERSATION ENDPOINTS
  app.get('/api/conversations', async (req: Request, res: Response) => {
    // Get the current user ID from the session or default to 1 for demonstration
    const userId = (req.session && req.session.userId) ? req.session.userId : 1; 
    const conversations = await storage.getConversations(userId);
    res.json(conversations);
  });
  
  app.get('/api/conversations/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid conversation ID' });
    }
    
    const conversation = await storage.getConversation(id);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }
    
    res.json(conversation);
  });
  
  app.post('/api/conversations', async (req: Request, res: Response) => {
    try {
      const validatedData = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation(validatedData);
      res.status(201).json(conversation);
    } catch (error) {
      res.status(400).json({ message: 'Invalid conversation data' });
    }
  });
  
  // MESSAGE ENDPOINTS
  app.get('/api/conversations/:id/messages', async (req: Request, res: Response) => {
    const conversationId = parseInt(req.params.id);
    if (isNaN(conversationId)) {
      return res.status(400).json({ message: 'Invalid conversation ID' });
    }
    
    const messages = await storage.getMessages(conversationId);
    res.json(messages);
  });
  
  app.post('/api/messages', async (req: Request, res: Response) => {
    try {
      const validatedData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedData);
      
      // Update conversation with latest message
      await storage.updateConversation(message.conversationId, {
        lastMessage: message.content,
        lastMessageTime: message.timestamp
      });
      
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ message: 'Invalid message data' });
    }
  });
  
  // Send a message through external messaging platform (without storing content)
  app.post('/api/conversations/:id/send', async (req: Request, res: Response) => {
    try {
      const conversationId = parseInt(req.params.id);
      if (isNaN(conversationId)) {
        return res.status(400).json({ message: 'Invalid conversation ID' });
      }
      
      // Get user ID from session
      const userId = (req.session && req.session.userId) ? req.session.userId : 1;
      
      // Extract message content from request
      const { content } = req.body;
      if (!content || typeof content !== 'string') {
        return res.status(400).json({ message: 'Message content is required' });
      }
      
      // Send the message through the messaging service
      const result = await MessagingService.sendMessage(conversationId, content, userId);
      
      if (result.success) {
        res.status(200).json({ 
          success: true, 
          externalMessageId: result.externalMessageId,
          message: 'Message sent successfully via external platform'
        });
      } else {
        res.status(500).json({ 
          success: false, 
          error: result.error || 'Failed to send message' 
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'An error occurred'
      });
    }
  });
  
  // CONVERSATION ANALYSIS ENDPOINT
  app.post('/api/conversations/:id/analyze', async (req: Request, res: Response) => {
    try {
      const conversationId = parseInt(req.params.id);
      if (isNaN(conversationId)) {
        return res.status(400).json({ message: 'Invalid conversation ID' });
      }
      
      // Get all messages for this conversation
      const messages = await storage.getMessages(conversationId);
      if (messages.length === 0) {
        return res.status(400).json({ message: 'Cannot analyze empty conversation' });
      }
      
      // Extract the message contents for analysis
      const messageContents = messages.map(msg => msg.content);
      
      // Use OpenAI to analyze the conversation
      const analysis = await analyzeConversation(messageContents);
      
      // Update the conversation with the analysis results
      await storage.updateConversation(conversationId, {
        category: analysis.category,
        keywords: analysis.keywords,
        aiConfidence: analysis.confidence.toString() // Convert number to string
      });
      
      res.json(analysis);
    } catch (error) {
      console.error('Error analyzing conversation:', error);
      res.status(500).json({ message: 'Failed to analyze conversation' });
    }
  });
  
  // FORM ENDPOINTS
  app.get('/api/forms', async (req: Request, res: Response) => {
    // Get the current user ID from the session or default to 1 for demonstration
    const userId = (req.session && req.session.userId) ? req.session.userId : 1;
    const type = req.query.type as string | undefined;
    const isTemplate = req.query.isTemplate === 'true';
    
    // If isTemplate is specified, use that instead of type
    if (req.query.isTemplate !== undefined) {
      const forms = await db.select()
        .from(schema.forms)
        .where(and(
          eq(schema.forms.userId, userId),
          eq(schema.forms.isTemplate, isTemplate)
        ))
        .orderBy(desc(schema.forms.updatedAt))
        .execute();
      
      return res.json(forms);
    }
    
    // Otherwise use regular type-based filtering
    const forms = await storage.getForms(userId, type);
    res.json(forms);
  });
  
  app.get('/api/forms/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid form ID' });
    }
    
    const form = await storage.getForm(id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    
    res.json(form);
  });
  
  // Get form by shareable link
  app.get('/api/forms/shared/:link', async (req: Request, res: Response) => {
    try {
      const shareableLink = req.params.link;
      if (!shareableLink) {
        return res.status(400).json({ message: 'Invalid form link' });
      }
      
      const form = await storage.getFormByShareableLink(shareableLink);
      if (!form) {
        return res.status(404).json({ message: 'Form not found' });
      }
      
      res.json(form);
    } catch (error) {
      console.error('Error fetching form by shareable link:', error);
      res.status(500).json({ message: 'Failed to fetch form' });
    }
  });
  
  app.post('/api/forms', async (req: Request, res: Response) => {
    try {
      // Generate a unique shareable link if not provided
      const formData = req.body;
      if (!formData.shareableLink) {
        // Create a unique ID for the form
        const uniqueId = `form-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        formData.shareableLink = uniqueId;
      }
      
      const validatedData = insertFormSchema.parse(formData);
      const form = await storage.createForm(validatedData);
      res.status(201).json(form);
    } catch (error) {
      console.error("Error creating form:", error);
      res.status(400).json({ message: 'Invalid form data' });
    }
  });
  
  app.post('/api/forms/create-from-template', async (req: Request, res: Response) => {
    try {
      const { templateId, ...customizations } = req.body;
      const userId = (req.session && req.session.userId) ? req.session.userId : 1;
      
      // First, get the template
      const template = await storage.getForm(parseInt(templateId));
      if (!template) {
        return res.status(404).json({ message: 'Template not found' });
      }
      
      // Create a unique ID for the form's shareable link
      const uniqueId = `form-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Create a new form based on the template
      const formData = {
        userId: userId,
        title: customizations.title || `Copy of ${template.title}`,
        type: template.type,
        content: template.content,
        blocks: template.blocks,
        status: "draft",
        isTemplate: false,
        templateId: template.id,
        shareableLink: uniqueId
      };
      
      const newForm = await storage.createForm(formData);
      res.status(201).json(newForm);
    } catch (error) {
      console.error("Error creating form from template:", error);
      res.status(500).json({ message: 'Failed to create form from template' });
    }
  });
  
  app.patch('/api/forms/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid form ID' });
    }
    
    try {
      const form = await storage.updateForm(id, req.body);
      if (!form) {
        return res.status(404).json({ message: 'Form not found' });
      }
      
      res.json(form);
    } catch (error) {
      res.status(400).json({ message: 'Invalid form data' });
    }
  });
  
  // TASK ENDPOINTS
  app.get('/api/tasks', async (req: Request, res: Response) => {
    // Get the current user ID from the session or default to 1 for demonstration
    const userId = (req.session && req.session.userId) ? req.session.userId : 1;
    let completed: boolean | undefined = undefined;
    
    if (req.query.completed !== undefined) {
      completed = req.query.completed === 'true';
    }
    
    const tasks = await storage.getTasks(userId, completed);
    res.json(tasks);
  });
  
  app.get('/api/tasks/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }
    
    const task = await storage.getTask(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.json(task);
  });
  
  app.post('/api/tasks', async (req: Request, res: Response) => {
    try {
      // Get the current user ID from the session
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      try {
        // Determine if this is a to-do task or an event based on taskType
        const taskType = req.body.taskType || 'todo';
        
        // Create task with our enhanced schema
        const taskData: Partial<InsertTask> = {
          userId,
          title: req.body.title || "New Task",
          description: req.body.description || "",
          priority: req.body.priority || "normal",
          taskType,
          status: req.body.status || "pending",
          isCompleted: req.body.isCompleted || false,
          dueDate: req.body.dueDate ? new Date(req.body.dueDate) : undefined
        };
        
        // Add event-specific properties if this is an event
        if (taskType === 'event') {
          taskData.meetingLink = req.body.meetingLink;
          taskData.meetingPlatform = req.body.meetingPlatform;
          taskData.startTime = req.body.startTime ? new Date(req.body.startTime) : undefined;
          taskData.endTime = req.body.endTime ? new Date(req.body.endTime) : undefined;
          taskData.participants = req.body.participants;
        }
        
        // Add related entity if provided
        if (req.body.relatedTo) {
          taskData.relatedTo = req.body.relatedTo;
        }
        
        const task = await storage.createTask(taskData as InsertTask);
        console.log('Task created successfully');
        res.status(201).json(task);
      } catch (storageError) {
        console.error('Storage error details:', storageError);
        return res.status(500).json({
          message: 'Database error while creating task',
          error: storageError instanceof Error ? storageError.message : String(storageError)
        });
      }
    } catch (error) {
      console.error('Task creation error:', error);
      res.status(400).json({
        message: 'General error creating task',
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });
  
  app.patch('/api/tasks/:id', async (req: Request, res: Response) => {
    // Get the current user ID from the session
    const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }
    
    try {
      // First, check if the task belongs to the current user
      const existingTask = await storage.getTask(id);
      if (!existingTask) {
        return res.status(404).json({ message: 'Task not found' });
      }
      
      if (existingTask.userId !== userId) {
        return res.status(403).json({ message: 'You do not have permission to update this task' });
      }
      
      // Process date fields correctly
      const updates: Partial<Task> = { ...req.body };
      
      if (updates.dueDate && typeof updates.dueDate === 'string') {
        updates.dueDate = new Date(updates.dueDate);
      }
      
      if (updates.startTime && typeof updates.startTime === 'string') {
        updates.startTime = new Date(updates.startTime);
      }
      
      if (updates.endTime && typeof updates.endTime === 'string') {
        updates.endTime = new Date(updates.endTime);
      }
      
      const task = await storage.updateTask(id, updates);
      res.json(task);
    } catch (error) {
      console.error('Task update error:', error);
      res.status(400).json({ message: 'Invalid task data', error: String(error) });
    }
  });

  // EMAIL ACCOUNT ENDPOINTS
  app.get('/api/email-accounts', async (req: Request, res: Response) => {
    try {
      // Get the current user ID from the session
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      const accounts = await storage.getEmailAccounts(userId);
      
      // Don't return password in the response
      const accountsWithoutPassword = accounts.map(account => {
        const { password, ...accountWithoutPassword } = account;
        return accountWithoutPassword;
      });
      
      res.json(accountsWithoutPassword);
    } catch (error) {
      console.error('Error fetching email accounts:', error);
      res.status(500).json({ message: 'Failed to fetch email accounts' });
    }
  });
  
  app.get('/api/email-accounts/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid email account ID' });
      }
      
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      const account = await storage.getEmailAccount(id);
      
      if (!account || account.userId !== userId) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Don't return password in the response
      const { password, ...accountWithoutPassword } = account;
      res.json(accountWithoutPassword);
    } catch (error) {
      console.error('Error fetching email account:', error);
      res.status(500).json({ message: 'Failed to fetch email account' });
    }
  });
  
  app.post('/api/email-accounts', async (req: Request, res: Response) => {
    try {
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      // Validate the request body
      const validatedData = insertEmailAccountSchema.parse({
        ...req.body,
        userId
      });
      
      // Create the email account
      const account = await storage.createEmailAccount(validatedData);
      
      // Don't return password in the response
      const { password, ...accountWithoutPassword } = account;
      res.status(201).json(accountWithoutPassword);
    } catch (error) {
      console.error('Error creating email account:', error);
      res.status(400).json({ message: 'Invalid email account data' });
    }
  });
  
  app.patch('/api/email-accounts/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid email account ID' });
      }
      
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      // Make sure the account belongs to the user
      const account = await storage.getEmailAccount(id);
      if (!account || account.userId !== userId) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Update the account
      const updatedAccount = await storage.updateEmailAccount(id, req.body);
      
      if (!updatedAccount) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Don't return password in the response
      const { password, ...accountWithoutPassword } = updatedAccount;
      res.json(accountWithoutPassword);
    } catch (error) {
      console.error('Error updating email account:', error);
      res.status(400).json({ message: 'Invalid email account data' });
    }
  });
  
  app.delete('/api/email-accounts/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid email account ID' });
      }
      
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      // Make sure the account belongs to the user
      const account = await storage.getEmailAccount(id);
      if (!account || account.userId !== userId) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Delete the account
      const success = await storage.deleteEmailAccount(id);
      
      if (!success) {
        return res.status(500).json({ message: 'Failed to delete email account' });
      }
      
      res.status(204).end();
    } catch (error) {
      console.error('Error deleting email account:', error);
      res.status(500).json({ message: 'Failed to delete email account' });
    }
  });
  
  app.post('/api/email-accounts/:id/test', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid email account ID' });
      }
      
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      // Make sure the account belongs to the user
      const account = await storage.getEmailAccount(id);
      if (!account || account.userId !== userId) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Import the email service dynamically to avoid circular dependency
      const { testEmailConnection } = await import('./email/emailService');
      
      // Test the connection
      const success = await testEmailConnection(id);
      
      res.json({ success });
    } catch (error) {
      console.error('Error testing email connection:', error);
      res.status(500).json({ message: 'Failed to test email connection' });
    }
  });
  
  app.post('/api/email-accounts/:id/fetch', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid email account ID' });
      }
      
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      // Make sure the account belongs to the user
      const account = await storage.getEmailAccount(id);
      if (!account || account.userId !== userId) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Import the email service dynamically to avoid circular dependency
      const { fetchInboxMessages } = await import('./email/emailService');
      
      // Fetch the emails (limit can be specified in the request body)
      const limit = req.body.limit || 50;
      const emails = await fetchInboxMessages(id, limit);
      
      res.json(emails);
    } catch (error) {
      console.error('Error fetching emails:', error);
      res.status(500).json({ message: 'Failed to fetch emails' });
    }
  });
  
  app.post('/api/email-accounts/:id/import', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid email account ID' });
      }
      
      const userId = (req.session && req.session.userId) ? req.session.userId : undefined;
      
      if (!userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }
      
      // Make sure the account belongs to the user
      const account = await storage.getEmailAccount(id);
      if (!account || account.userId !== userId) {
        return res.status(404).json({ message: 'Email account not found' });
      }
      
      // Import the email service dynamically to avoid circular dependency
      const { fetchInboxMessages, importEmailsAsConversations } = await import('./email/emailService');
      
      // Fetch the emails
      const limit = req.body.limit || 20; // Lower limit for import to avoid overload
      const emails = await fetchInboxMessages(id, limit);
      
      // Import the emails as conversations
      const count = await importEmailsAsConversations(id, emails);
      
      res.json({ 
        success: true, 
        count,
        message: `Successfully imported ${count} email conversations`
      });
    } catch (error) {
      console.error('Error importing emails:', error);
      res.status(500).json({ message: 'Failed to import emails as conversations' });
    }
  });
  
  // WhatsApp account routes
  app.get('/api/whatsapp-accounts', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accounts = await storage.getWhatsappAccounts(req.session.userId);
      res.json(accounts);
    } catch (err) {
      console.error('Error fetching WhatsApp accounts:', err);
      res.status(500).json({ error: 'Failed to fetch WhatsApp accounts' });
    }
  });

  app.get('/api/whatsapp-accounts/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getWhatsappAccount(accountId);
      if (!account) return res.status(404).json({ error: 'WhatsApp account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      res.json(account);
    } catch (err) {
      console.error('Error fetching WhatsApp account:', err);
      res.status(500).json({ error: 'Failed to fetch WhatsApp account' });
    }
  });

  app.post('/api/whatsapp-accounts', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const data = insertWhatsappAccountSchema.parse({
        ...req.body,
        userId: req.session.userId
      });
      
      const account = await storage.createWhatsappAccount(data);
      res.status(201).json(account);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ errors: err.errors });
      }
      console.error('Error creating WhatsApp account:', err);
      res.status(500).json({ error: 'Failed to create WhatsApp account' });
    }
  });

  app.patch('/api/whatsapp-accounts/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getWhatsappAccount(accountId);
      if (!account) return res.status(404).json({ error: 'WhatsApp account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      const updatedAccount = await storage.updateWhatsappAccount(accountId, req.body);
      res.json(updatedAccount);
    } catch (err) {
      console.error('Error updating WhatsApp account:', err);
      res.status(500).json({ error: 'Failed to update WhatsApp account' });
    }
  });

  app.delete('/api/whatsapp-accounts/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getWhatsappAccount(accountId);
      if (!account) return res.status(404).json({ error: 'WhatsApp account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      const success = await storage.deleteWhatsappAccount(accountId);
      if (success) {
        res.sendStatus(204);
      } else {
        res.status(500).json({ error: 'Failed to delete WhatsApp account' });
      }
    } catch (err) {
      console.error('Error deleting WhatsApp account:', err);
      res.status(500).json({ error: 'Failed to delete WhatsApp account' });
    }
  });

  app.post('/api/whatsapp-accounts/:id/test', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getWhatsappAccount(accountId);
      if (!account) return res.status(404).json({ error: 'WhatsApp account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      // Start connection test
      await storage.updateWhatsappConnectionStatus(accountId, 'testing');
      
      // Placeholder for actual WhatsApp API connection test
      // This would be implemented when the WhatsApp service is created
      const isConnected = true; // Simulate successful connection for now
      
      if (isConnected) {
        await storage.updateWhatsappConnectionStatus(accountId, 'connected');
        res.json({ success: true, status: 'connected' });
      } else {
        await storage.updateWhatsappConnectionStatus(accountId, 'error', 'Failed to connect to WhatsApp');
        res.status(400).json({ 
          success: false, 
          status: 'error', 
          message: 'Failed to connect to WhatsApp. Please check your credentials.'
        });
      }
    } catch (err) {
      console.error('Error testing WhatsApp connection:', err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      await storage.updateWhatsappConnectionStatus(parseInt(req.params.id), 'error', errorMessage);
      res.status(500).json({ 
        success: false, 
        status: 'error', 
        message: `Connection error: ${errorMessage}`
      });
    }
  });

  // Messenger account routes
  app.get('/api/messenger-accounts', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accounts = await storage.getMessengerAccounts(req.session.userId);
      res.json(accounts);
    } catch (err) {
      console.error('Error fetching Messenger accounts:', err);
      res.status(500).json({ error: 'Failed to fetch Messenger accounts' });
    }
  });

  app.get('/api/messenger-accounts/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getMessengerAccount(accountId);
      if (!account) return res.status(404).json({ error: 'Messenger account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      res.json(account);
    } catch (err) {
      console.error('Error fetching Messenger account:', err);
      res.status(500).json({ error: 'Failed to fetch Messenger account' });
    }
  });

  app.post('/api/messenger-accounts', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const data = insertMessengerAccountSchema.parse({
        ...req.body,
        userId: req.session.userId
      });
      
      const account = await storage.createMessengerAccount(data);
      res.status(201).json(account);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ errors: err.errors });
      }
      console.error('Error creating Messenger account:', err);
      res.status(500).json({ error: 'Failed to create Messenger account' });
    }
  });

  app.patch('/api/messenger-accounts/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getMessengerAccount(accountId);
      if (!account) return res.status(404).json({ error: 'Messenger account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      const updatedAccount = await storage.updateMessengerAccount(accountId, req.body);
      res.json(updatedAccount);
    } catch (err) {
      console.error('Error updating Messenger account:', err);
      res.status(500).json({ error: 'Failed to update Messenger account' });
    }
  });

  app.delete('/api/messenger-accounts/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getMessengerAccount(accountId);
      if (!account) return res.status(404).json({ error: 'Messenger account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      const success = await storage.deleteMessengerAccount(accountId);
      if (success) {
        res.sendStatus(204);
      } else {
        res.status(500).json({ error: 'Failed to delete Messenger account' });
      }
    } catch (err) {
      console.error('Error deleting Messenger account:', err);
      res.status(500).json({ error: 'Failed to delete Messenger account' });
    }
  });

  app.post('/api/messenger-accounts/:id/test', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const accountId = parseInt(req.params.id);
      if (isNaN(accountId)) return res.status(400).json({ error: 'Invalid account ID' });
      
      const account = await storage.getMessengerAccount(accountId);
      if (!account) return res.status(404).json({ error: 'Messenger account not found' });
      if (account.userId !== req.session.userId) return res.sendStatus(403);
      
      // Start connection test
      await storage.updateMessengerConnectionStatus(accountId, 'testing');
      
      // Placeholder for actual Messenger API connection test
      // This would be implemented when the Messenger service is created
      const isConnected = true; // Simulate successful connection for now
      
      if (isConnected) {
        await storage.updateMessengerConnectionStatus(accountId, 'connected');
        res.json({ success: true, status: 'connected' });
      } else {
        await storage.updateMessengerConnectionStatus(accountId, 'error', 'Failed to connect to Messenger');
        res.status(400).json({ 
          success: false, 
          status: 'error', 
          message: 'Failed to connect to Messenger. Please check your credentials.'
        });
      }
    } catch (err) {
      console.error('Error testing Messenger connection:', err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      await storage.updateMessengerConnectionStatus(parseInt(req.params.id), 'error', errorMessage);
      res.status(500).json({ 
        success: false, 
        status: 'error', 
        message: `Connection error: ${errorMessage}`
      });
    }
  });
  
  // CUSTOM VIEWS ENDPOINTS
  app.get('/api/custom-views', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const views = await storage.getCustomViews(req.session.userId);
      res.json(views);
    } catch (error) {
      console.error('Error getting custom views:', error);
      res.status(500).json({ error: 'Failed to get custom views' });
    }
  });
  
  app.get('/api/custom-views/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const viewId = parseInt(req.params.id);
      if (isNaN(viewId)) return res.status(400).json({ error: 'Invalid view ID' });
      
      const view = await storage.getCustomView(viewId);
      if (!view) return res.status(404).json({ error: 'Custom view not found' });
      
      // Verify that the user has access to this view
      if (view.userId !== req.session.userId) {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      res.json(view);
    } catch (error) {
      console.error('Error getting custom view:', error);
      res.status(500).json({ error: 'Failed to get custom view' });
    }
  });
  
  app.post('/api/custom-views', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      // Validate and create the custom view
      const validatedData = insertCustomViewSchema.parse({
        ...req.body,
        userId: req.session.userId // Ensure the view is associated with the logged-in user
      });
      
      const view = await storage.createCustomView(validatedData);
      res.status(201).json(view);
    } catch (error) {
      console.error('Error creating custom view:', error);
      res.status(400).json({ error: 'Invalid custom view data' });
    }
  });
  
  app.patch('/api/custom-views/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const viewId = parseInt(req.params.id);
      if (isNaN(viewId)) return res.status(400).json({ error: 'Invalid view ID' });
      
      // First, get the custom view to make sure it exists and belongs to the user
      const existingView = await storage.getCustomView(viewId);
      if (!existingView) return res.status(404).json({ error: 'Custom view not found' });
      
      // Verify that the user has access to this view
      if (existingView.userId !== req.session.userId) {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      // Update the view with the new data
      const updatedView = await storage.updateCustomView(viewId, req.body);
      if (!updatedView) return res.status(404).json({ error: 'Failed to update custom view' });
      
      res.json(updatedView);
    } catch (error) {
      console.error('Error updating custom view:', error);
      res.status(400).json({ error: 'Invalid custom view data' });
    }
  });
  
  app.delete('/api/custom-views/:id', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const viewId = parseInt(req.params.id);
      if (isNaN(viewId)) return res.status(400).json({ error: 'Invalid view ID' });
      
      // First, get the custom view to make sure it exists and belongs to the user
      const existingView = await storage.getCustomView(viewId);
      if (!existingView) return res.status(404).json({ error: 'Custom view not found' });
      
      // Verify that the user has access to this view
      if (existingView.userId !== req.session.userId) {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      // Delete the view
      const success = await storage.deleteCustomView(viewId);
      if (!success) return res.status(500).json({ error: 'Failed to delete custom view' });
      
      res.status(204).end();
    } catch (error) {
      console.error('Error deleting custom view:', error);
      res.status(500).json({ error: 'Failed to delete custom view' });
    }
  });
  
  // Special endpoint to reclassify a conversation into a different view
  app.post('/api/custom-views/:id/add-conversation/:conversationId', async (req: Request, res: Response) => {
    if (!req.session.userId) return res.sendStatus(401);
    
    try {
      const viewId = parseInt(req.params.id);
      const conversationId = parseInt(req.params.conversationId);
      
      if (isNaN(viewId) || isNaN(conversationId)) {
        return res.status(400).json({ error: 'Invalid ID parameters' });
      }
      
      // Verify the view exists and belongs to the user
      const view = await storage.getCustomView(viewId);
      if (!view) return res.status(404).json({ error: 'Custom view not found' });
      if (view.userId !== req.session.userId) return res.status(403).json({ error: 'Access denied' });
      
      // Verify the conversation exists and belongs to the user
      const conversation = await storage.getConversation(conversationId);
      if (!conversation) return res.status(404).json({ error: 'Conversation not found' });
      if (conversation.userId !== req.session.userId) return res.status(403).json({ error: 'Access denied' });
      
      // Update the conversation with the new view ID
      // This is a user-initiated action that would help train the AI for future classification
      const updatedConversation = await storage.updateConversation(conversationId, {
        // Use any to temporarily fix type issues with the new fields
        // This should be addressed by updating the updateConversation function signature
        ...(({ customViewId: viewId, classifiedBy: 'user' }) as any)
      });
      
      if (!updatedConversation) {
        return res.status(500).json({ error: 'Failed to update conversation' });
      }
      
      res.json(updatedConversation);
    } catch (error) {
      console.error('Error adding conversation to view:', error);
      res.status(500).json({ error: 'Failed to add conversation to view' });
    }
  });
  
  // WhatsApp Webhook
  app.post('/api/webhooks/whatsapp', async (req: Request, res: Response) => {
    try {
      const { body } = req;
      
      // Verify webhook with Meta (WhatsApp Business API uses Meta's verification mechanism)
      if (body.object === 'whatsapp_business_account') {
        if (req.query['hub.mode'] === 'subscribe' && 
            req.query['hub.verify_token'] === process.env.WHATSAPP_VERIFY_TOKEN) {
          res.status(200).send(req.query['hub.challenge']);
          return;
        }
        
        // Process incoming message
        if (body.entry && Array.isArray(body.entry)) {
          for (const entry of body.entry) {
            const changes = entry.changes || [];
            for (const change of changes) {
              if (change.field === 'messages') {
                const messages = change.value?.messages || [];
                for (const message of messages) {
                  // Extract WhatsApp account ID from metadata
                  const whatsappAccountId = change.value?.metadata?.phone_number_id;
                  if (!whatsappAccountId) continue;
                  
                  // Find the WhatsApp account in our system - using a temporary approach
                  // since the actual implementations are not complete
                  const whatsappAccounts = await storage.getWhatsappAccounts(0); // Getting all accounts
                  const whatsappAccount = whatsappAccounts.find(a => a.id === Number(whatsappAccountId));
                  if (!whatsappAccount) continue;
                  
                  // Extract message data
                  const messageId = message.id;
                  const from = message.from; // Phone number of sender
                  const text = message.text?.body;
                  const messageTimestamp = new Date(message.timestamp);
                  
                  // Find or create conversation
                  // We need to add a 'source' property to our stored conversation source model
                  let conversation = (await storage.getConversations(whatsappAccount.userId))
                    .find(c => c.channelType === 'whatsapp' && c.source === from);
                  
                  if (!conversation) {
                    // Create new conversation
                    const contactName = from; // Use phone number as default name
                    const contactInitials = from.substring(0, 2);
                    
                    conversation = await storage.createConversation({
                      userId: whatsappAccount.userId,
                      contactName,
                      contactInitials,
                      contactBgColor: 'green-100', // Default color for WhatsApp
                      channelType: 'whatsapp',
                      source: 'whatsapp',
                      lastMessage: text,
                      lastMessageTime: messageTimestamp,
                      isUnread: true
                    });
                  } else {
                    // Update existing conversation
                    await storage.updateConversation(conversation.id, {
                      lastMessage: text,
                      lastMessageTime: messageTimestamp,
                      isUnread: true
                    });
                  }
                  
                  // Create message record
                  if (text) {
                    await storage.createMessage({
                      userId: whatsappAccount.userId,
                      conversationId: conversation.id,
                      content: text,
                      sender: 'contact'
                    });
                  }
                }
              }
            }
          }
        }
        
        res.status(200).send('EVENT_RECEIVED');
      } else {
        res.sendStatus(404);
      }
    } catch (error) {
      console.error("WhatsApp webhook error:", error);
      res.sendStatus(500);
    }
  });
  
  // Messenger Webhook
  app.post('/api/webhooks/messenger', async (req: Request, res: Response) => {
    try {
      const { body } = req;
      
      // Verify webhook with Facebook Messenger
      if (req.query['hub.mode'] === 'subscribe' && 
          req.query['hub.verify_token'] === process.env.MESSENGER_VERIFY_TOKEN) {
        res.status(200).send(req.query['hub.challenge']);
        return;
      }
      
      // Process incoming messages
      if (body.object === 'page') {
        for (const entry of body.entry) {
          const pageId = entry.id;
          
          // Find the Messenger account in our system - using a temporary approach
          // since the actual implementations are not complete
          const messengerAccounts = await storage.getMessengerAccounts(0);
          const messengerAccount = messengerAccounts.find(a => a.pageId === pageId);
          
          if (!messengerAccount) continue;
          
          for (const messaging of entry.messaging || []) {
            if (messaging.message) {
              const senderId = messaging.sender.id;
              const messageText = messaging.message.text;
              const messageTimestamp = new Date(messaging.timestamp);
              const messageId = messaging.message.mid;
              
              // Find or create conversation
              let conversation = (await storage.getConversations(messengerAccount.userId))
                .find(c => c.channelType === 'messenger' && c.source === senderId);
              
              if (!conversation) {
                // Create new conversation
                const contactName = senderId; // Use ID as default name
                const contactInitials = "FB"; // Default initials for Facebook
                
                conversation = await storage.createConversation({
                  userId: messengerAccount.userId,
                  contactName,
                  contactInitials,
                  contactBgColor: 'blue-100', // Default color for Messenger
                  channelType: 'messenger',
                  source: 'messenger',
                  lastMessage: messageText,
                  lastMessageTime: messageTimestamp,
                  isUnread: true
                });
              } else {
                // Update existing conversation
                await storage.updateConversation(conversation.id, {
                  lastMessage: messageText,
                  lastMessageTime: messageTimestamp,
                  isUnread: true
                });
              }
              
              // Create message record
              if (messageText) {
                await storage.createMessage({
                  userId: messengerAccount.userId,
                  conversationId: conversation.id,
                  content: messageText,
                  sender: 'contact'
                });
              }
            }
          }
        }
        
        res.status(200).send('EVENT_RECEIVED');
      } else {
        res.sendStatus(404);
      }
    } catch (error) {
      console.error("Messenger webhook error:", error);
      res.sendStatus(500);
    }
  });

  // WhatsApp webhook endpoint - using our interface approach
  app.post('/api/webhooks/whatsapp', (req: Request, res: Response) => {
    WebhookHandler.handleWhatsAppWebhook(req, res);
  });
  
  // Messenger webhook endpoint - using our interface approach
  app.post('/api/webhooks/messenger', (req: Request, res: Response) => {
    WebhookHandler.handleMessengerWebhook(req, res);
  });
  
  // Email webhook endpoint
  app.post('/api/webhooks/email', (req: Request, res: Response) => {
    WebhookHandler.handleEmailWebhook(req, res);
  });
  
  // Generic webhook endpoint for custom platforms
  app.post('/api/webhooks/generic', (req: Request, res: Response) => {
    WebhookHandler.handleGenericWebhook(req, res);
  });

  const httpServer = createServer(app);
  return httpServer;
}
