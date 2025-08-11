import { 
  users, type User, type InsertUser,
  emailAccounts, type EmailAccount, type InsertEmailAccount,
  whatsappAccounts, type WhatsappAccount, type InsertWhatsappAccount,
  messengerAccounts, type MessengerAccount, type InsertMessengerAccount,
  messages, type Message, type InsertMessage,
  conversations, type Conversation, type InsertConversation,
  forms, type Form, type InsertForm,
  tasks, type Task, type InsertTask,
  customViews, type CustomView, type InsertCustomView
} from "@shared/schema";

// Interface defining storage methods
export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Email account methods
  getEmailAccounts(userId: number): Promise<EmailAccount[]>;
  getEmailAccount(id: number): Promise<EmailAccount | undefined>;
  createEmailAccount(emailAccount: InsertEmailAccount): Promise<EmailAccount>;
  updateEmailAccount(id: number, updates: Partial<EmailAccount>): Promise<EmailAccount | undefined>;
  deleteEmailAccount(id: number): Promise<boolean>;
  updateEmailConnectionStatus(id: number, status: string, error?: string): Promise<EmailAccount | undefined>;
  
  // WhatsApp account methods
  getWhatsappAccounts(userId: number): Promise<WhatsappAccount[]>;
  getWhatsappAccount(id: number): Promise<WhatsappAccount | undefined>;
  getWhatsappAccountByPhoneNumber(phoneNumber: string): Promise<WhatsappAccount | undefined>;
  createWhatsappAccount(whatsappAccount: InsertWhatsappAccount): Promise<WhatsappAccount>;
  updateWhatsappAccount(id: number, updates: Partial<WhatsappAccount>): Promise<WhatsappAccount | undefined>;
  deleteWhatsappAccount(id: number): Promise<boolean>;
  updateWhatsappConnectionStatus(id: number, status: string, error?: string): Promise<WhatsappAccount | undefined>;
  
  // Messenger account methods
  getMessengerAccounts(userId: number): Promise<MessengerAccount[]>;
  getMessengerAccount(id: number): Promise<MessengerAccount | undefined>;
  getMessengerAccountByPageId(pageId: string): Promise<MessengerAccount | undefined>;
  createMessengerAccount(messengerAccount: InsertMessengerAccount): Promise<MessengerAccount>;
  updateMessengerAccount(id: number, updates: Partial<MessengerAccount>): Promise<MessengerAccount | undefined>;
  deleteMessengerAccount(id: number): Promise<boolean>;
  updateMessengerConnectionStatus(id: number, status: string, error?: string): Promise<MessengerAccount | undefined>;
  
  // Conversation methods
  getConversations(userId: number): Promise<Conversation[]>;
  getConversation(id: number): Promise<Conversation | undefined>;
  createConversation(conversation: InsertConversation): Promise<Conversation>;
  updateConversation(id: number, updates: Partial<Conversation>): Promise<Conversation | undefined>;
  
  // Message methods
  getMessages(conversationId: number): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  
  // Form methods
  getForms(userId: number, type?: string, isTemplateFilter?: boolean): Promise<Form[]>;
  getForm(id: number): Promise<Form | undefined>;
  getFormByShareableLink(shareableLink: string): Promise<Form | undefined>;
  createForm(form: InsertForm): Promise<Form>;
  updateForm(id: number, updates: Partial<Form>): Promise<Form | undefined>;
  
  // Task methods
  getTasks(userId: number, completed?: boolean): Promise<Task[]>;
  getTask(id: number): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined>;
  
  // Custom view methods
  getCustomViews(userId: number): Promise<CustomView[]>;
  getCustomView(id: number): Promise<CustomView | undefined>;
  createCustomView(view: InsertCustomView): Promise<CustomView>;
  updateCustomView(id: number, updates: Partial<CustomView>): Promise<CustomView | undefined>;
  deleteCustomView(id: number): Promise<boolean>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private emailAccounts: Map<number, EmailAccount>;
  private whatsappAccounts: Map<number, WhatsappAccount>;
  private messengerAccounts: Map<number, MessengerAccount>;
  private conversations: Map<number, Conversation>;
  private messages: Map<number, Message>;
  private forms: Map<number, Form>;
  private tasks: Map<number, Task>;
  private customViews: Map<number, CustomView>;
  
  private currentUserId: number;
  private currentEmailAccountId: number;
  private currentWhatsappAccountId: number;
  private currentMessengerAccountId: number;
  private currentConversationId: number;
  private currentMessageId: number;
  private currentFormId: number;
  private currentTaskId: number;
  private currentCustomViewId: number;

  constructor() {
    this.users = new Map();
    this.emailAccounts = new Map();
    this.whatsappAccounts = new Map();
    this.messengerAccounts = new Map();
    this.conversations = new Map();
    this.messages = new Map();
    this.forms = new Map();
    this.tasks = new Map();
    this.customViews = new Map();
    
    this.currentUserId = 1;
    this.currentEmailAccountId = 1;
    this.currentWhatsappAccountId = 1;
    this.currentMessengerAccountId = 1;
    this.currentConversationId = 1;
    this.currentMessageId = 1;
    this.currentFormId = 1;
    this.currentTaskId = 1;
    this.currentCustomViewId = 1;
    
    // Initialize with a demo user
    this.createUser({
      username: "johnsmith",
      password: "password123",
      displayName: "John Smith",
      email: "john@example.com",
      avatarInitials: "JS",
      avatarBg: "primary-200"
    });
    
    // Initialize with sample conversations
    this.createConversation({
      userId: 1,
      contactName: "Lucy Smith",
      contactInitials: "L",
      contactBgColor: "blue-100",
      channelType: "email",
      lastMessage: "Confirming my appointment for today at 4pm...",
      lastMessageTime: new Date(),
      isUnread: false
    });
    
    this.createConversation({
      userId: 1,
      contactName: "David Johnson",
      contactInitials: "D",
      contactBgColor: "green-100",
      channelType: "whatsapp",
      lastMessage: "Thanks for sending over the invoice. I've processed the payment...",
      lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isUnread: false
    });
    
    this.createConversation({
      userId: 1,
      contactName: "Maria Garcia",
      contactInitials: "M",
      contactBgColor: "purple-100",
      channelType: "sms",
      lastMessage: "I'd like to reschedule my appointment from next week to...",
      lastMessageTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      isUnread: false
    });
    
    // Add email conversation with proper email formatting
    this.createConversation({
      userId: 1,
      contactName: "Myprotein Store",
      contactInitials: "M",
      contactBgColor: "green-200",
      channelType: "email",
      lastMessage: "Subject: Your Order Confirmation #12345",
      lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isUnread: true,
      category: "sales",
      source: "email"
    });

    // Initialize with sample messages for Lucy's conversation
    this.createMessage({
      userId: 1,
      content: "Hi there, I'd like to confirm my appointment for today at 4pm. Is that still available?",
      sender: "contact",
      conversationId: 1,
      timestamp: new Date(Date.now() - 60 * 60 * 1000)
    });
    
    this.createMessage({
      userId: 1,
      content: "Yes, Lucy! Your appointment for 4:00 PM today is confirmed. Is there anything specific you'd like to discuss during our session?",
      sender: "user",
      conversationId: 1,
      timestamp: new Date(Date.now() - 30 * 60 * 1000)
    });

    // Add email messages with proper email formatting
    this.createMessage({
      userId: 1,
      content: "Subject: Your Order Confirmation #12345\n\nDear Valued Customer,\n\nThank you for your recent order! We're excited to confirm your purchase of:\n\n• Impact Whey Protein - Chocolate (2.5kg)\n• Creatine Monohydrate (1kg)\n• Multivitamin Tablets (180 count)\n\nOrder Total: $89.99\nEstimated Delivery: 3-5 business days\n\nYour order is being prepared and will be shipped soon. You'll receive a tracking number once it's dispatched.\n\nBest regards,\nThe Myprotein Team",
      sender: "contact",
      conversationId: 4,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    });

    this.createMessage({
      userId: 1,
      content: "Subject: Re: Your Order Confirmation #12345\n\nThank you for the confirmation! Looking forward to receiving my order.",
      sender: "user",
      conversationId: 4,
      timestamp: new Date(Date.now() - 90 * 60 * 1000)
    });
    
    // Initialize with sample forms
    this.createForm({
      userId: 1,
      title: "Invoice #INV-2023-0456",
      type: "invoice",
      content: {
        items: [
          { description: "Consultation", amount: 99 }
        ],
        notes: "Thank you for your business"
      },
      status: "paid",
      recipient: "Lucy Smith",
      amount: "$99.00",
      isTemplate: false,
      createdBy: "ai"
    });
    
    this.createForm({
      userId: 1,
      title: "Medical Consent Form",
      type: "form",
      content: {
        fields: 12,
        sections: ["Personal Information", "Medical History", "Consent"]
      },
      status: "template",
      isTemplate: true,
      createdBy: "user"
    });
    
    this.createForm({
      userId: 1,
      title: "Standard Invoice",
      type: "invoice",
      content: {
        fields: "Variable",
        sections: ["Client Information", "Services", "Payment Terms"]
      },
      status: "template",
      isTemplate: true,
      createdBy: "user"
    });
    
    // Initialize with sample tasks
    this.createTask({
      userId: 1,
      title: "Prepare for Lucy's 4:00 PM appointment",
      description: "Review past appointments and prepare necessary materials",
      dueDate: new Date(new Date().setHours(16, 0, 0, 0)),
      isCompleted: false,
      priority: "normal",
      relatedTo: { type: "conversation", id: 1 }
    });
    
    this.createTask({
      userId: 1,
      title: "Review quarterly reports",
      description: "Go through Q2 financial reports and prepare summary",
      dueDate: new Date(),
      isCompleted: false,
      priority: "high"
    });
    
    this.createTask({
      userId: 1,
      title: "Send welcome package to Maria",
      description: "Email onboarding materials to new client",
      dueDate: new Date(),
      isCompleted: true,
      priority: "normal",
      relatedTo: { type: "conversation", id: 3 }
    });
    
    // Initialize with sample custom views
    this.createCustomView({
      userId: 1,
      name: "Sales",
      icon: "briefcase",
      color: "#4F46E5",
      filters: { category: "sales" },
      isDefault: false,
      sortOrder: 1
    });
    
    this.createCustomView({
      userId: 1,
      name: "New Customers",
      icon: "user-plus",
      color: "#10B981",
      filters: { keywords: ["new", "inquiry", "first"] },
      isDefault: false,
      sortOrder: 2
    });
    
    this.createCustomView({
      userId: 1,
      name: "Finance",
      icon: "dollar-sign",
      color: "#F59E0B",
      filters: { 
        category: "finance", 
        keywords: ["invoice", "payment", "bill"] 
      },
      isDefault: false,
      sortOrder: 3
    });
  }

  // USER METHODS
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // EMAIL ACCOUNT METHODS
  async getEmailAccounts(userId: number): Promise<EmailAccount[]> {
    return Array.from(this.emailAccounts.values())
      .filter(account => account.userId === userId)
      .sort((a, b) => {
        const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return dateB - dateA;
      });
  }
  
  async getEmailAccount(id: number): Promise<EmailAccount | undefined> {
    return this.emailAccounts.get(id);
  }
  
  async createEmailAccount(insertEmailAccount: InsertEmailAccount): Promise<EmailAccount> {
    const id = this.currentEmailAccountId++;
    const now = new Date();
    
    const emailAccount: EmailAccount = {
      ...insertEmailAccount,
      id,
      lastSyncTime: null,
      connectionStatus: 'disconnected',
      error: null,
      createdAt: now,
      updatedAt: now,
      displayName: insertEmailAccount.displayName || insertEmailAccount.email,
      active: insertEmailAccount.active ?? true,
      useSSL: insertEmailAccount.useSSL ?? true
    };
    
    this.emailAccounts.set(id, emailAccount);
    return emailAccount;
  }
  
  async updateEmailAccount(id: number, updates: Partial<EmailAccount>): Promise<EmailAccount | undefined> {
    const emailAccount = this.emailAccounts.get(id);
    if (!emailAccount) return undefined;
    
    const updatedEmailAccount = {
      ...emailAccount,
      ...updates,
      updatedAt: new Date()
    };
    
    this.emailAccounts.set(id, updatedEmailAccount);
    return updatedEmailAccount;
  }
  
  async deleteEmailAccount(id: number): Promise<boolean> {
    return this.emailAccounts.delete(id);
  }
  
  async updateEmailConnectionStatus(id: number, status: string, error?: string): Promise<EmailAccount | undefined> {
    const emailAccount = this.emailAccounts.get(id);
    if (!emailAccount) return undefined;
    
    const updatedEmailAccount = {
      ...emailAccount,
      connectionStatus: status,
      error: error || null,
      updatedAt: new Date()
    };
    
    this.emailAccounts.set(id, updatedEmailAccount);
    return updatedEmailAccount;
  }
  
  // WHATSAPP ACCOUNT METHODS
  async getWhatsappAccounts(userId: number): Promise<WhatsappAccount[]> {
    return Array.from(this.whatsappAccounts.values())
      .filter(account => account.userId === userId)
      .sort((a, b) => {
        const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return dateB - dateA;
      });
  }
  
  async getWhatsappAccount(id: number): Promise<WhatsappAccount | undefined> {
    return this.whatsappAccounts.get(id);
  }
  
  async getWhatsappAccountByPhoneNumber(phoneNumber: string): Promise<WhatsappAccount | undefined> {
    return Array.from(this.whatsappAccounts.values()).find(
      account => account.phoneNumber === phoneNumber
    );
  }
  
  async createWhatsappAccount(insertWhatsappAccount: InsertWhatsappAccount): Promise<WhatsappAccount> {
    const id = this.currentWhatsappAccountId++;
    const now = new Date();
    
    const whatsappAccount: WhatsappAccount = {
      ...insertWhatsappAccount,
      id,
      lastSyncTime: null,
      connectionStatus: 'disconnected',
      error: null,
      createdAt: now,
      updatedAt: now,
      displayName: insertWhatsappAccount.displayName || insertWhatsappAccount.phoneNumber,
      active: insertWhatsappAccount.active ?? true
    };
    
    this.whatsappAccounts.set(id, whatsappAccount);
    return whatsappAccount;
  }
  
  async updateWhatsappAccount(id: number, updates: Partial<WhatsappAccount>): Promise<WhatsappAccount | undefined> {
    const whatsappAccount = this.whatsappAccounts.get(id);
    if (!whatsappAccount) return undefined;
    
    const updatedWhatsappAccount = {
      ...whatsappAccount,
      ...updates,
      updatedAt: new Date()
    };
    
    this.whatsappAccounts.set(id, updatedWhatsappAccount);
    return updatedWhatsappAccount;
  }
  
  async deleteWhatsappAccount(id: number): Promise<boolean> {
    return this.whatsappAccounts.delete(id);
  }
  
  async updateWhatsappConnectionStatus(id: number, status: string, error?: string): Promise<WhatsappAccount | undefined> {
    const whatsappAccount = this.whatsappAccounts.get(id);
    if (!whatsappAccount) return undefined;
    
    const updatedWhatsappAccount = {
      ...whatsappAccount,
      connectionStatus: status,
      error: error || null,
      updatedAt: new Date()
    };
    
    this.whatsappAccounts.set(id, updatedWhatsappAccount);
    return updatedWhatsappAccount;
  }
  
  // MESSENGER ACCOUNT METHODS
  async getMessengerAccounts(userId: number): Promise<MessengerAccount[]> {
    return Array.from(this.messengerAccounts.values())
      .filter(account => account.userId === userId)
      .sort((a, b) => {
        const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return dateB - dateA;
      });
  }
  
  async getMessengerAccount(id: number): Promise<MessengerAccount | undefined> {
    return this.messengerAccounts.get(id);
  }
  
  async getMessengerAccountByPageId(pageId: string): Promise<MessengerAccount | undefined> {
    return Array.from(this.messengerAccounts.values()).find(
      account => account.pageId === pageId
    );
  }
  
  async createMessengerAccount(insertMessengerAccount: InsertMessengerAccount): Promise<MessengerAccount> {
    const id = this.currentMessengerAccountId++;
    const now = new Date();
    
    const messengerAccount: MessengerAccount = {
      ...insertMessengerAccount,
      id,
      lastSyncTime: null,
      connectionStatus: 'disconnected',
      error: null,
      createdAt: now,
      updatedAt: now,
      displayName: insertMessengerAccount.displayName || insertMessengerAccount.pageId,
      active: insertMessengerAccount.active ?? true
    };
    
    this.messengerAccounts.set(id, messengerAccount);
    return messengerAccount;
  }
  
  async updateMessengerAccount(id: number, updates: Partial<MessengerAccount>): Promise<MessengerAccount | undefined> {
    const messengerAccount = this.messengerAccounts.get(id);
    if (!messengerAccount) return undefined;
    
    const updatedMessengerAccount = {
      ...messengerAccount,
      ...updates,
      updatedAt: new Date()
    };
    
    this.messengerAccounts.set(id, updatedMessengerAccount);
    return updatedMessengerAccount;
  }
  
  async deleteMessengerAccount(id: number): Promise<boolean> {
    return this.messengerAccounts.delete(id);
  }
  
  async updateMessengerConnectionStatus(id: number, status: string, error?: string): Promise<MessengerAccount | undefined> {
    const messengerAccount = this.messengerAccounts.get(id);
    if (!messengerAccount) return undefined;
    
    const updatedMessengerAccount = {
      ...messengerAccount,
      connectionStatus: status,
      error: error || null,
      updatedAt: new Date()
    };
    
    this.messengerAccounts.set(id, updatedMessengerAccount);
    return updatedMessengerAccount;
  }
  
  // CONVERSATION METHODS
  async getConversations(userId: number): Promise<Conversation[]> {
    return Array.from(this.conversations.values())
      .filter(conv => conv.userId === userId)
      .sort((a, b) => {
        const dateA = a.lastMessageTime ? new Date(a.lastMessageTime).getTime() : 0;
        const dateB = b.lastMessageTime ? new Date(b.lastMessageTime).getTime() : 0;
        return dateB - dateA;
      });
  }
  
  async getConversation(id: number): Promise<Conversation | undefined> {
    return this.conversations.get(id);
  }
  
  async createConversation(insertConversation: InsertConversation): Promise<Conversation> {
    const id = this.currentConversationId++;
    const conversation: Conversation = { 
      ...insertConversation, 
      id,
      lastMessage: insertConversation.lastMessage || null,
      lastMessageTime: insertConversation.lastMessageTime || null,
      isUnread: insertConversation.isUnread !== undefined ? insertConversation.isUnread : false,
      category: insertConversation.category || "uncategorized",
      source: insertConversation.source || "internal",
      keywords: insertConversation.keywords || [],
      aiConfidence: insertConversation.aiConfidence || "0.0",
      customViewId: insertConversation.customViewId || null
    };
    this.conversations.set(id, conversation);
    return conversation;
  }
  
  async updateConversation(id: number, updates: Partial<Conversation>): Promise<Conversation | undefined> {
    const conversation = this.conversations.get(id);
    if (!conversation) return undefined;
    
    const updatedConversation = { ...conversation, ...updates };
    this.conversations.set(id, updatedConversation);
    return updatedConversation;
  }
  
  // MESSAGE METHODS
  async getMessages(conversationId: number): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(msg => msg.conversationId === conversationId)
      .sort((a, b) => {
        const dateA = new Date(a.timestamp).getTime();
        const dateB = new Date(b.timestamp).getTime();
        return dateA - dateB;
      });
  }
  
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = this.currentMessageId++;
    const message: Message = { 
      ...insertMessage, 
      id, 
      timestamp: insertMessage.timestamp || new Date() 
    };
    this.messages.set(id, message);
    
    // Update the corresponding conversation's last message
    const conversation = this.conversations.get(message.conversationId);
    if (conversation) {
      this.updateConversation(conversation.id, {
        lastMessage: message.content,
        lastMessageTime: message.timestamp
      });
    }
    
    return message;
  }
  
  // FORM METHODS
  async getForms(userId: number, type?: string, isTemplateFilter?: boolean): Promise<Form[]> {
    return Array.from(this.forms.values())
      .filter(form => {
        // First match on userId
        if (form.userId !== userId) return false;
        
        // Then filter by isTemplate if specified
        if (isTemplateFilter !== undefined) {
          return form.isTemplate === isTemplateFilter;
        }
        
        // Otherwise filter by type if specified
        return !type || form.type === type;
      })
      .sort((a, b) => {
        const dateA = new Date(a.updatedAt).getTime();
        const dateB = new Date(b.updatedAt).getTime();
        return dateB - dateA;
      });
  }
  
  async getForm(id: number): Promise<Form | undefined> {
    return this.forms.get(id);
  }
  
  async getFormByShareableLink(shareableLink: string): Promise<Form | undefined> {
    return Array.from(this.forms.values()).find(
      form => form.shareableLink === shareableLink
    );
  }
  
  async createForm(insertForm: InsertForm): Promise<Form> {
    const id = this.currentFormId++;
    const now = new Date();
    const form: Form = {
      ...insertForm,
      id,
      createdAt: now,
      updatedAt: now,
      status: insertForm.status || null,
      recipient: insertForm.recipient || null,
      amount: insertForm.amount || null,
      isTemplate: insertForm.isTemplate || false,
      createdBy: insertForm.createdBy || "user",
      templateId: insertForm.templateId || null,
      shareableLink: insertForm.shareableLink || null,
      blocks: insertForm.blocks || {}
    };
    this.forms.set(id, form);
    return form;
  }
  
  async updateForm(id: number, updates: Partial<Form>): Promise<Form | undefined> {
    const form = this.forms.get(id);
    if (!form) return undefined;
    
    const updatedForm = {
      ...form,
      ...updates,
      updatedAt: new Date()
    };
    this.forms.set(id, updatedForm);
    return updatedForm;
  }
  
  // TASK METHODS
  async getTasks(userId: number, completed?: boolean): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter(task => {
        const completionMatch = completed === undefined || task.isCompleted === completed;
        return task.userId === userId && completionMatch;
      })
      .sort((a, b) => {
        // Sort by completion status, then by due date
        if (a.isCompleted !== b.isCompleted) {
          return a.isCompleted ? 1 : -1;
        }
        
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
  }
  
  async getTask(id: number): Promise<Task | undefined> {
    return this.tasks.get(id);
  }
  
  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = this.currentTaskId++;
    const task: Task = {
      ...insertTask,
      id,
      createdAt: new Date(),
      description: insertTask.description || null,
      dueDate: insertTask.dueDate || null,
      isCompleted: insertTask.isCompleted !== undefined ? insertTask.isCompleted : false,
      priority: insertTask.priority || "normal", 
      status: insertTask.status || "pending",
      taskType: insertTask.taskType || "todo",
      meetingLink: insertTask.meetingLink || null,
      meetingPlatform: insertTask.meetingPlatform || null,
      startTime: insertTask.startTime || null,
      endTime: insertTask.endTime || null,
      participants: insertTask.participants || null, 
      relatedTo: insertTask.relatedTo || null
    };
    this.tasks.set(id, task);
    return task;
  }
  
  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { ...task, ...updates };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }
  
  // CUSTOM VIEW METHODS
  async getCustomViews(userId: number): Promise<CustomView[]> {
    return Array.from(this.customViews.values())
      .filter(view => view.userId === userId)
      .sort((a, b) => {
        // Sort by sort order first
        const sortOrderA = a.sortOrder ?? 0;
        const sortOrderB = b.sortOrder ?? 0;
        if (sortOrderA !== sortOrderB) {
          return sortOrderA - sortOrderB;
        }
        // Then by creation date
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
  }
  
  async getCustomView(id: number): Promise<CustomView | undefined> {
    return this.customViews.get(id);
  }
  
  async createCustomView(insertCustomView: InsertCustomView): Promise<CustomView> {
    const id = this.currentCustomViewId++;
    const now = new Date();
    
    const customView: CustomView = {
      ...insertCustomView,
      id,
      createdAt: now,
      updatedAt: now,
      icon: insertCustomView.icon || "folder",
      color: insertCustomView.color || "#FFFFFF",
      isDefault: insertCustomView.isDefault || false,
      sortOrder: insertCustomView.sortOrder || 0
    };
    
    this.customViews.set(id, customView);
    return customView;
  }
  
  async updateCustomView(id: number, updates: Partial<CustomView>): Promise<CustomView | undefined> {
    const customView = this.customViews.get(id);
    if (!customView) return undefined;
    
    const updatedCustomView = {
      ...customView,
      ...updates,
      updatedAt: new Date()
    };
    
    this.customViews.set(id, updatedCustomView);
    return updatedCustomView;
  }
  
  async deleteCustomView(id: number): Promise<boolean> {
    return this.customViews.delete(id);
  }
}

// Database storage implementation using Drizzle ORM
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";
import { 
  users, 
  conversations, 
  messages, 
  forms, 
  tasks, 
  emailAccounts, 
  whatsappAccounts, 
  messengerAccounts,
  customViews
} from "@shared/schema";

export class DatabaseStorage implements IStorage {
  // USER METHODS
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // EMAIL ACCOUNT METHODS
  async getEmailAccounts(userId: number): Promise<EmailAccount[]> {
    return await db.select().from(emailAccounts).where(eq(emailAccounts.userId, userId));
  }

  async getEmailAccount(id: number): Promise<EmailAccount | undefined> {
    const [account] = await db.select().from(emailAccounts).where(eq(emailAccounts.id, id));
    return account || undefined;
  }

  async createEmailAccount(insertAccount: InsertEmailAccount): Promise<EmailAccount> {
    const [account] = await db
      .insert(emailAccounts)
      .values(insertAccount)
      .returning();
    return account;
  }

  async updateEmailAccount(id: number, updates: Partial<EmailAccount>): Promise<EmailAccount | undefined> {
    const [account] = await db
      .update(emailAccounts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(emailAccounts.id, id))
      .returning();
    return account || undefined;
  }

  // WHATSAPP ACCOUNT METHODS
  async getWhatsappAccounts(userId: number): Promise<WhatsappAccount[]> {
    return await db.select().from(whatsappAccounts).where(eq(whatsappAccounts.userId, userId));
  }

  async createWhatsappAccount(insertAccount: InsertWhatsappAccount): Promise<WhatsappAccount> {
    const [account] = await db
      .insert(whatsappAccounts)
      .values(insertAccount)
      .returning();
    return account;
  }

  async updateWhatsappAccount(id: number, updates: Partial<WhatsappAccount>): Promise<WhatsappAccount | undefined> {
    const [account] = await db
      .update(whatsappAccounts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(whatsappAccounts.id, id))
      .returning();
    return account || undefined;
  }

  // MESSENGER ACCOUNT METHODS
  async getMessengerAccounts(userId: number): Promise<MessengerAccount[]> {
    return await db.select().from(messengerAccounts).where(eq(messengerAccounts.userId, userId));
  }

  async createMessengerAccount(insertAccount: InsertMessengerAccount): Promise<MessengerAccount> {
    const [account] = await db
      .insert(messengerAccounts)
      .values(insertAccount)
      .returning();
    return account;
  }

  async updateMessengerAccount(id: number, updates: Partial<MessengerAccount>): Promise<MessengerAccount | undefined> {
    const [account] = await db
      .update(messengerAccounts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(messengerAccounts.id, id))
      .returning();
    return account || undefined;
  }

  // CONVERSATION METHODS
  async getConversations(userId: number): Promise<Conversation[]> {
    return await db.select().from(conversations)
      .where(eq(conversations.userId, userId))
      .orderBy(desc(conversations.lastMessageTime));
  }

  async getConversation(id: number): Promise<Conversation | undefined> {
    const [conversation] = await db.select().from(conversations).where(eq(conversations.id, id));
    return conversation || undefined;
  }

  async createConversation(insertConversation: InsertConversation): Promise<Conversation> {
    const [conversation] = await db
      .insert(conversations)
      .values(insertConversation)
      .returning();
    return conversation;
  }

  async updateConversation(id: number, updates: Partial<Conversation>): Promise<Conversation | undefined> {
    const [conversation] = await db
      .update(conversations)
      .set(updates)
      .where(eq(conversations.id, id))
      .returning();
    return conversation || undefined;
  }

  // MESSAGE METHODS
  async getMessages(conversationId: number): Promise<Message[]> {
    return await db.select().from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(messages.timestamp);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db
      .insert(messages)
      .values({
        ...insertMessage,
        timestamp: insertMessage.timestamp || new Date()
      })
      .returning();
    
    // Update the corresponding conversation's last message
    if (message) {
      await db
        .update(conversations)
        .set({
          lastMessage: message.content,
          lastMessageTime: message.timestamp
        })
        .where(eq(conversations.id, message.conversationId));
    }
    
    return message;
  }

  // FORM METHODS
  async getForms(userId: number, type?: string, isTemplateFilter?: boolean): Promise<Form[]> {
    let query = db.select().from(forms).where(eq(forms.userId, userId));
    
    // Add template filter if provided
    if (isTemplateFilter !== undefined) {
      query = query.where(and(eq(forms.userId, userId), eq(forms.isTemplate, isTemplateFilter)));
    }
    // Add type filter if provided (but not when filtering by template)
    else if (type) {
      query = query.where(and(eq(forms.userId, userId), eq(forms.type, type)));
    }
    
    return await query.orderBy(desc(forms.updatedAt));
  }

  async getForm(id: number): Promise<Form | undefined> {
    const [form] = await db.select().from(forms).where(eq(forms.id, id));
    return form || undefined;
  }

  async getFormByShareableLink(shareableLink: string): Promise<Form | undefined> {
    const [form] = await db.select().from(forms).where(eq(forms.shareableLink, shareableLink));
    return form || undefined;
  }

  async createForm(insertForm: InsertForm): Promise<Form> {
    const [form] = await db
      .insert(forms)
      .values(insertForm)
      .returning();
    return form;
  }

  async updateForm(id: number, updates: Partial<Form>): Promise<Form | undefined> {
    const [form] = await db
      .update(forms)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(forms.id, id))
      .returning();
    return form || undefined;
  }

  // TASK METHODS
  async getTasks(userId: number, completed?: boolean): Promise<Task[]> {
    let query = db.select().from(tasks).where(eq(tasks.userId, userId));
    
    if (completed !== undefined) {
      query = query.where(and(eq(tasks.userId, userId), eq(tasks.isCompleted, completed)));
    }
    
    return await query.orderBy(tasks.dueDate);
  }

  async getTask(id: number): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task || undefined;
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db
      .insert(tasks)
      .values(insertTask)
      .returning();
    return task;
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const [task] = await db
      .update(tasks)
      .set(updates)
      .where(eq(tasks.id, id))
      .returning();
    return task || undefined;
  }

  // CUSTOM VIEW METHODS
  async getCustomViews(userId: number): Promise<CustomView[]> {
    return await db.select().from(customViews)
      .where(eq(customViews.userId, userId))
      .orderBy(customViews.name);
  }

  async getCustomView(id: number): Promise<CustomView | undefined> {
    const [view] = await db.select().from(customViews).where(eq(customViews.id, id));
    return view || undefined;
  }

  async createCustomView(insertView: InsertCustomView): Promise<CustomView> {
    const [view] = await db
      .insert(customViews)
      .values(insertView)
      .returning();
    return view;
  }

  async updateCustomView(id: number, updates: Partial<CustomView>): Promise<CustomView | undefined> {
    const [view] = await db
      .update(customViews)
      .set(updates)
      .where(eq(customViews.id, id))
      .returning();
    return view || undefined;
  }

  async deleteCustomView(id: number): Promise<boolean> {
    const result = await db.delete(customViews).where(eq(customViews.id, id));
    return result.rowCount > 0;
  }
}

// Import and use the PostgreSQL storage implementation
import { PgStorage } from "./pgStorage";

// Use database storage since emails are imported into the database
export const storage = new PgStorage();
