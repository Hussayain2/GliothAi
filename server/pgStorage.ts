import { 
  users, type User, type InsertUser,
  emailAccounts, type EmailAccount, type InsertEmailAccount,
  messages, type Message, type InsertMessage,
  conversations, type Conversation, type InsertConversation,
  forms, type Form, type InsertForm,
  tasks, type Task, type InsertTask,
  whatsappAccounts, type WhatsappAccount, type InsertWhatsappAccount,
  messengerAccounts, type MessengerAccount, type InsertMessengerAccount,
  customViews, type CustomView, type InsertCustomView
} from "@shared/schema";
import { IStorage } from "./storage";
import { db } from "./db";
import { and, eq, desc, asc, isNotNull, isNull } from "drizzle-orm";

// PostgreSQL storage implementation
export class PgStorage implements IStorage {
  // USER METHODS
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }
  
  // EMAIL ACCOUNT METHODS
  async getEmailAccounts(userId: number): Promise<EmailAccount[]> {
    return await db.select()
      .from(emailAccounts)
      .where(eq(emailAccounts.userId, userId))
      .orderBy(desc(emailAccounts.updatedAt))
      .execute();
  }
  
  async getEmailAccount(id: number): Promise<EmailAccount | undefined> {
    const result = await db.select()
      .from(emailAccounts)
      .where(eq(emailAccounts.id, id))
      .execute();
    return result[0];
  }
  
  async createEmailAccount(email: InsertEmailAccount): Promise<EmailAccount> {
    const now = new Date();
    const emailWithDates = {
      ...email,
      createdAt: now,
      updatedAt: now,
      connectionStatus: 'disconnected',
      lastSyncTime: null,
      error: null
    };
    
    const result = await db.insert(emailAccounts)
      .values(emailWithDates)
      .returning()
      .execute();
    return result[0];
  }
  
  async updateEmailAccount(id: number, updates: Partial<EmailAccount>): Promise<EmailAccount | undefined> {
    const updatesWithTimestamp = {
      ...updates,
      updatedAt: new Date()
    };
    
    const result = await db.update(emailAccounts)
      .set(updatesWithTimestamp)
      .where(eq(emailAccounts.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  async deleteEmailAccount(id: number): Promise<boolean> {
    const result = await db.delete(emailAccounts)
      .where(eq(emailAccounts.id, id))
      .execute();
    // Check if any rows were affected by the delete operation
    return result && Array.isArray(result) && result.length > 0;
  }
  
  async updateEmailConnectionStatus(id: number, status: string, error?: string): Promise<EmailAccount | undefined> {
    const updates = {
      connectionStatus: status,
      error: error || null,
      updatedAt: new Date()
    };
    
    const result = await db.update(emailAccounts)
      .set(updates)
      .where(eq(emailAccounts.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  // CONVERSATION METHODS
  async getConversations(userId: number): Promise<Conversation[]> {
    return await db.select()
      .from(conversations)
      .where(eq(conversations.userId, userId))
      .orderBy(desc(conversations.lastMessageTime))
      .execute();
  }
  
  async getConversation(id: number): Promise<Conversation | undefined> {
    const result = await db.select()
      .from(conversations)
      .where(eq(conversations.id, id))
      .execute();
    return result[0];
  }
  
  async createConversation(conversation: InsertConversation): Promise<Conversation> {
    const result = await db.insert(conversations)
      .values(conversation)
      .returning()
      .execute();
    return result[0];
  }
  
  async updateConversation(id: number, updates: Partial<Conversation>): Promise<Conversation | undefined> {
    const result = await db.update(conversations)
      .set(updates)
      .where(eq(conversations.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  // MESSAGE METHODS
  async getMessages(conversationId: number): Promise<Message[]> {
    return await db.select()
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(asc(messages.timestamp))
      .execute();
  }
  
  async createMessage(message: InsertMessage): Promise<Message> {
    const result = await db.insert(messages)
      .values(message)
      .returning()
      .execute();
    
    // Update the corresponding conversation's last message
    if (result[0]) {
      await db.update(conversations)
        .set({
          lastMessage: message.content,
          lastMessageTime: new Date()
        })
        .where(eq(conversations.id, message.conversationId))
        .execute();
    }
    
    return result[0];
  }
  
  // FORM METHODS
  async getForms(userId: number, type?: string, isTemplateFilter?: boolean): Promise<Form[]> {
    // Handle isTemplate filter explicitly if provided
    if (isTemplateFilter !== undefined) {
      return await db.select()
        .from(forms)
        .where(and(
          eq(forms.userId, userId),
          eq(forms.isTemplate, isTemplateFilter)
        ))
        .orderBy(desc(forms.updatedAt))
        .execute();
    }
    // Legacy type-based filtering
    else if (type) {
      return await db.select()
        .from(forms)
        .where(and(
          eq(forms.userId, userId), 
          eq(forms.type, type)
        ))
        .orderBy(desc(forms.updatedAt))
        .execute();
    } 
    // No filters, return all forms
    else {
      return await db.select()
        .from(forms)
        .where(eq(forms.userId, userId))
        .orderBy(desc(forms.updatedAt))
        .execute();
    }
  }
  
  async getForm(id: number): Promise<Form | undefined> {
    const result = await db.select()
      .from(forms)
      .where(eq(forms.id, id))
      .execute();
    return result[0];
  }
  
  async getFormByShareableLink(shareableLink: string): Promise<Form | undefined> {
    const result = await db.select()
      .from(forms)
      .where(eq(forms.shareableLink, shareableLink))
      .execute();
    return result[0];
  }
  
  async createForm(form: InsertForm): Promise<Form> {
    const now = new Date();
    const formWithDates = {
      ...form,
      createdAt: now,
      updatedAt: now
    };
    
    const result = await db.insert(forms)
      .values(formWithDates)
      .returning()
      .execute();
    return result[0];
  }
  
  async updateForm(id: number, updates: Partial<Form>): Promise<Form | undefined> {
    const updatesWithTimestamp = {
      ...updates,
      updatedAt: new Date()
    };
    
    const result = await db.update(forms)
      .set(updatesWithTimestamp)
      .where(eq(forms.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  // TASK METHODS
  async getTasks(userId: number, completed?: boolean): Promise<Task[]> {
    if (completed !== undefined) {
      const results = await db.select()
        .from(tasks)
        .where(and(
          eq(tasks.userId, userId),
          eq(tasks.isCompleted, completed)
        ))
        .execute();
        
      // Sort by due date
      return this.sortTasksByDueDate(results);
    } else {
      const results = await db.select()
        .from(tasks)
        .where(eq(tasks.userId, userId))
        .execute();
        
      // Sort by completion status then due date
      return this.sortTasksByDueDate(results);
    }
  }
  
  // Helper method to sort tasks
  private sortTasksByDueDate(taskList: Task[]): Task[] {
    return taskList.sort((a, b) => {
      // First, sort by completion status
      if (a.isCompleted !== b.isCompleted) {
        return a.isCompleted ? 1 : -1;
      }
      
      // Then by due date (null dates come last)
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });
  }
  
  async getTask(id: number): Promise<Task | undefined> {
    const result = await db.select()
      .from(tasks)
      .where(eq(tasks.id, id))
      .execute();
    return result[0];
  }
  
  async createTask(task: InsertTask): Promise<Task> {
    try {
      console.log('PgStorage.createTask - Received task data:', task);
      
      // Ensure we have a valid userId
      if (!task.userId || typeof task.userId !== 'number') {
        throw new Error(`Invalid userId in task data: ${task.userId}`);
      }
      
      // Build task with normalized values
      const normalizedTask = {
        userId: task.userId,
        title: task.title,
        description: task.description || null,
        dueDate: task.dueDate ? new Date(task.dueDate) : null,
        isCompleted: task.isCompleted === true,
        priority: task.priority || 'normal',
        relatedTo: task.relatedTo || null,
        createdAt: new Date()
      };
      
      console.log('PgStorage.createTask - Normalized task:', normalizedTask);
      
      // Attempt to insert the task
      const result = await db.insert(tasks)
        .values(normalizedTask)
        .returning()
        .execute();
        
      console.log('PgStorage.createTask - Insert result:', result);
      
      if (!result || result.length === 0) {
        throw new Error('Database insert succeeded but returned no results');
      }
      
      return result[0];
    } catch (error) {
      console.error('PgStorage.createTask - Database error:', error);
      throw error;
    }
  }
  
  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const result = await db.update(tasks)
      .set(updates)
      .where(eq(tasks.id, id))
      .returning()
      .execute();
    return result[0];
  }

  // WHATSAPP ACCOUNT METHODS
  async getWhatsappAccounts(userId: number): Promise<WhatsappAccount[]> {
    return await db.select()
      .from(whatsappAccounts)
      .where(eq(whatsappAccounts.userId, userId))
      .orderBy(desc(whatsappAccounts.updatedAt))
      .execute();
  }
  
  async getWhatsappAccount(id: number): Promise<WhatsappAccount | undefined> {
    const result = await db.select()
      .from(whatsappAccounts)
      .where(eq(whatsappAccounts.id, id))
      .execute();
    return result[0];
  }
  
  async getWhatsappAccountByPhoneNumber(phoneNumber: string): Promise<WhatsappAccount | undefined> {
    const result = await db.select()
      .from(whatsappAccounts)
      .where(eq(whatsappAccounts.phoneNumber, phoneNumber))
      .execute();
    return result[0];
  }
  
  async createWhatsappAccount(account: InsertWhatsappAccount): Promise<WhatsappAccount> {
    const now = new Date();
    const accountWithDates = {
      ...account,
      createdAt: now,
      updatedAt: now,
      connectionStatus: 'disconnected',
      lastSyncTime: null,
      error: null
    };
    
    const result = await db.insert(whatsappAccounts)
      .values(accountWithDates)
      .returning()
      .execute();
    return result[0];
  }
  
  async updateWhatsappAccount(id: number, updates: Partial<WhatsappAccount>): Promise<WhatsappAccount | undefined> {
    const updatesWithTimestamp = {
      ...updates,
      updatedAt: new Date()
    };
    
    const result = await db.update(whatsappAccounts)
      .set(updatesWithTimestamp)
      .where(eq(whatsappAccounts.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  async deleteWhatsappAccount(id: number): Promise<boolean> {
    const result = await db.delete(whatsappAccounts)
      .where(eq(whatsappAccounts.id, id))
      .execute();
    // Check if any rows were affected by the delete operation
    return result && Array.isArray(result) && result.length > 0;
  }
  
  async updateWhatsappConnectionStatus(id: number, status: string, error?: string): Promise<WhatsappAccount | undefined> {
    const updates = {
      connectionStatus: status,
      error: error || null,
      updatedAt: new Date()
    };
    
    const result = await db.update(whatsappAccounts)
      .set(updates)
      .where(eq(whatsappAccounts.id, id))
      .returning()
      .execute();
    return result[0];
  }

  // MESSENGER ACCOUNT METHODS
  async getMessengerAccounts(userId: number): Promise<MessengerAccount[]> {
    return await db.select()
      .from(messengerAccounts)
      .where(eq(messengerAccounts.userId, userId))
      .orderBy(desc(messengerAccounts.updatedAt))
      .execute();
  }
  
  async getMessengerAccount(id: number): Promise<MessengerAccount | undefined> {
    const result = await db.select()
      .from(messengerAccounts)
      .where(eq(messengerAccounts.id, id))
      .execute();
    return result[0];
  }
  
  async getMessengerAccountByPageId(pageId: string): Promise<MessengerAccount | undefined> {
    const result = await db.select()
      .from(messengerAccounts)
      .where(eq(messengerAccounts.pageId, pageId))
      .execute();
    return result[0];
  }
  
  async createMessengerAccount(account: InsertMessengerAccount): Promise<MessengerAccount> {
    const now = new Date();
    const accountWithDates = {
      ...account,
      createdAt: now,
      updatedAt: now,
      connectionStatus: 'disconnected',
      lastSyncTime: null,
      error: null
    };
    
    const result = await db.insert(messengerAccounts)
      .values(accountWithDates)
      .returning()
      .execute();
    return result[0];
  }
  
  async updateMessengerAccount(id: number, updates: Partial<MessengerAccount>): Promise<MessengerAccount | undefined> {
    const updatesWithTimestamp = {
      ...updates,
      updatedAt: new Date()
    };
    
    const result = await db.update(messengerAccounts)
      .set(updatesWithTimestamp)
      .where(eq(messengerAccounts.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  async deleteMessengerAccount(id: number): Promise<boolean> {
    const result = await db.delete(messengerAccounts)
      .where(eq(messengerAccounts.id, id))
      .execute();
    // Check if any rows were affected by the delete operation
    return result && Array.isArray(result) && result.length > 0;
  }
  
  async updateMessengerConnectionStatus(id: number, status: string, error?: string): Promise<MessengerAccount | undefined> {
    const updates = {
      connectionStatus: status,
      error: error || null,
      updatedAt: new Date()
    };
    
    const result = await db.update(messengerAccounts)
      .set(updates)
      .where(eq(messengerAccounts.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  // CUSTOM VIEW METHODS
  async getCustomViews(userId: number): Promise<CustomView[]> {
    return await db.select()
      .from(customViews)
      .where(eq(customViews.userId, userId))
      .orderBy(asc(customViews.sortOrder), desc(customViews.createdAt))
      .execute();
  }
  
  async getCustomView(id: number): Promise<CustomView | undefined> {
    const result = await db.select()
      .from(customViews)
      .where(eq(customViews.id, id))
      .execute();
    return result[0];
  }
  
  async createCustomView(view: InsertCustomView): Promise<CustomView> {
    const now = new Date();
    const viewWithDates = {
      ...view,
      createdAt: now,
      updatedAt: now,
      icon: view.icon || "folder",
      color: view.color || "#FFFFFF",
      isDefault: view.isDefault || false,
      sortOrder: view.sortOrder || 0
    };
    
    const result = await db.insert(customViews)
      .values(viewWithDates)
      .returning()
      .execute();
    return result[0];
  }
  
  async updateCustomView(id: number, updates: Partial<CustomView>): Promise<CustomView | undefined> {
    const updatesWithTimestamp = {
      ...updates,
      updatedAt: new Date()
    };
    
    const result = await db.update(customViews)
      .set(updatesWithTimestamp)
      .where(eq(customViews.id, id))
      .returning()
      .execute();
    return result[0];
  }
  
  async deleteCustomView(id: number): Promise<boolean> {
    const result = await db.delete(customViews)
      .where(eq(customViews.id, id))
      .execute();
    // Check if any rows were affected by the delete operation
    return result && Array.isArray(result) && result.length > 0;
  }
}