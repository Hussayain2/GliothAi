import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { 
  insertConversationSchema, 
  insertMessageSchema, 
  insertFormSchema, 
  insertTaskSchema,
  AssistantRequest 
} from "@shared/schema";
import { processAssistantMessage, generateConversationReply } from "./ai/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // All API routes should be prefixed with /api
  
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
    // In a real app, we'd get userId from session. Using 1 for demo.
    const userId = 1; 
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
  
  // FORM ENDPOINTS
  app.get('/api/forms', async (req: Request, res: Response) => {
    // In a real app, we'd get userId from session. Using 1 for demo.
    const userId = 1;
    const type = req.query.type as string | undefined;
    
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
  
  app.post('/api/forms', async (req: Request, res: Response) => {
    try {
      const validatedData = insertFormSchema.parse(req.body);
      const form = await storage.createForm(validatedData);
      res.status(201).json(form);
    } catch (error) {
      res.status(400).json({ message: 'Invalid form data' });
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
    // In a real app, we'd get userId from session. Using 1 for demo.
    const userId = 1;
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
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ message: 'Invalid task data' });
    }
  });
  
  app.patch('/api/tasks/:id', async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }
    
    try {
      const task = await storage.updateTask(id, req.body);
      if (!task) {
        return res.status(404).json({ message: 'Task not found' });
      }
      
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: 'Invalid task data' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
