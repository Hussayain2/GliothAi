import { pgTable, text, serial, integer, boolean, timestamp, jsonb, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// USER MODEL
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name").notNull(),
  email: text("email").notNull(),
  avatarInitials: text("avatar_initials").notNull(),
  avatarBg: text("avatar_bg").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  displayName: true,
  email: true,
  avatarInitials: true,
  avatarBg: true,
});

// EMAIL ACCOUNT MODEL
export const emailAccounts = pgTable("email_accounts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  email: text("email").notNull(),
  host: text("host").notNull(),
  port: integer("port").notNull(),
  username: text("username").notNull(),
  password: text("password").notNull(),
  useSSL: boolean("use_ssl").default(true),
  active: boolean("active").default(true),
  lastSyncTime: timestamp("last_sync_time"),
  displayName: text("display_name"),
  connectionStatus: text("connection_status").default("disconnected"), // 'connected', 'disconnected', 'error'
  error: text("error"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertEmailAccountSchema = createInsertSchema(emailAccounts).pick({
  userId: true,
  email: true,
  host: true,
  port: true,
  username: true,
  password: true,
  useSSL: true,
  active: true,
  displayName: true,
});

// MESSAGE MODEL
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  sender: text("sender").notNull(), // 'user', 'ai', 'contact'
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  conversationId: integer("conversation_id").notNull().references(() => conversations.id),
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  userId: true,
  content: true,
  sender: true,
  conversationId: true,
});

// CONVERSATION MODEL
export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  contactName: text("contact_name").notNull(),
  contactInitials: text("contact_initials").notNull(),
  contactBgColor: text("contact_bg_color").notNull(),
  channelType: text("channel_type").notNull(), // 'email', 'sms', 'whatsapp', 'messenger', 'internal'
  lastMessage: text("last_message"),
  lastMessageTime: timestamp("last_message_time"),
  isUnread: boolean("is_unread").default(false),
  // Added fields for conversation categorization
  category: text("category").default("uncategorized"), // 'sales', 'support', 'finance', 'clinical', 'uncategorized'
  source: text("source").default("internal"), // 'email', 'whatsapp', 'messenger', 'internal'
  keywords: text("keywords").array(), // Keywords extracted from messages for AI categorization
  aiConfidence: decimal("ai_confidence", { precision: 4, scale: 2 }).default("0.0"), // Confidence score of AI categorization
  customViewId: integer("custom_view_id").references(() => customViews.id), // Reference to user-defined view
  classifiedBy: text("classified_by").default("ai") // 'ai', 'user', 'rule' - who/what classified this conversation
});

export const insertConversationSchema = createInsertSchema(conversations).pick({
  userId: true,
  contactName: true,
  contactInitials: true,
  contactBgColor: true,
  channelType: true,
  lastMessage: true,
  lastMessageTime: true,
  isUnread: true,
  category: true,
  source: true,
  keywords: true,
  aiConfidence: true,
  customViewId: true,
  classifiedBy: true,
});

// FORM/INVOICE MODEL
export const forms = pgTable("forms", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  type: text("type").notNull(), // 'invoice', 'form', 'template', 'contract', 'medical', 'consent'
  content: jsonb("content").notNull(),
  blocks: jsonb("blocks").default("[]"), // Array of form blocks (sections)
  status: text("status"), // 'draft', 'sent', 'paid', 'completed', etc.
  recipient: text("recipient"),
  amount: text("amount"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  isTemplate: boolean("is_template").default(false), // Ensure this matches actual DB column name
  createdBy: text("created_by").default("user"), // 'user' or 'ai'
  templateId: integer("template_id").references(() => forms.id), // For forms created from a template
  shareableLink: text("shareable_link"), // Unique link for sharing the form
});

export const insertFormSchema = createInsertSchema(forms).pick({
  userId: true,
  title: true,
  type: true,
  content: true,
  blocks: true,
  status: true,
  recipient: true,
  amount: true,
  isTemplate: true,
  createdBy: true,
  templateId: true,
  shareableLink: true,
});

// TASK MODEL
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description"),
  dueDate: timestamp("due_date"),
  isCompleted: boolean("is_completed").default(false),
  priority: text("priority").default("normal"), // 'low', 'normal', 'high'
  taskType: text("task_type").default("todo"), // 'todo', 'event'
  status: text("status").default("pending"), // 'pending', 'in_progress', 'completed', 'cancelled'
  meetingLink: text("meeting_link"), // URL for Zoom, Google Meet, etc.
  meetingPlatform: text("meeting_platform"), // 'zoom', 'google_meet', 'teams', etc.
  startTime: timestamp("start_time"), // For events with specific start times
  endTime: timestamp("end_time"), // For events with specific end times
  participants: jsonb("participants"), // Array of participant info
  relatedTo: jsonb("related_to"), // Can link to a conversation, form, etc.
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTaskSchema = createInsertSchema(tasks).pick({
  userId: true,
  title: true,
  description: true,
  dueDate: true,
  isCompleted: true,
  priority: true,
  taskType: true,
  status: true,
  meetingLink: true,
  meetingPlatform: true,
  startTime: true,
  endTime: true,
  participants: true,
  relatedTo: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type EmailAccount = typeof emailAccounts.$inferSelect;
export type InsertEmailAccount = z.infer<typeof insertEmailAccountSchema>;

// WHATSAPP ACCOUNT MODEL
export const whatsappAccounts = pgTable("whatsapp_accounts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  phoneNumber: text("phone_number").notNull(),
  apiKey: text("api_key").notNull(),
  accountSid: text("account_sid").notNull(),
  displayName: text("display_name"),
  active: boolean("active").default(true),
  connectionStatus: text("connection_status").default("disconnected"), // 'connected', 'disconnected', 'error'
  error: text("error"),
  lastSyncTime: timestamp("last_sync_time"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertWhatsappAccountSchema = createInsertSchema(whatsappAccounts).pick({
  userId: true,
  phoneNumber: true,
  apiKey: true,
  accountSid: true,
  displayName: true,
  active: true,
});

// MESSENGER ACCOUNT MODEL
export const messengerAccounts = pgTable("messenger_accounts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  pageId: text("page_id").notNull(),
  accessToken: text("access_token").notNull(),
  displayName: text("display_name"),
  pageName: text("page_name").notNull(),
  active: boolean("active").default(true),
  connectionStatus: text("connection_status").default("disconnected"), // 'connected', 'disconnected', 'error'
  error: text("error"),
  lastSyncTime: timestamp("last_sync_time"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertMessengerAccountSchema = createInsertSchema(messengerAccounts).pick({
  userId: true,
  pageId: true,
  accessToken: true,
  pageName: true,
  displayName: true,
  active: true,
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = z.infer<typeof insertConversationSchema>;

export type Form = typeof forms.$inferSelect;
export type InsertForm = z.infer<typeof insertFormSchema>;

export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;

export type WhatsappAccount = typeof whatsappAccounts.$inferSelect;
export type InsertWhatsappAccount = z.infer<typeof insertWhatsappAccountSchema>;

export type MessengerAccount = typeof messengerAccounts.$inferSelect;
export type InsertMessengerAccount = z.infer<typeof insertMessengerAccountSchema>;

// CUSTOM VIEW MODEL
export const customViews = pgTable("custom_views", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  icon: text("icon").default("folder"), // Use lucide-react icon names
  color: text("color").default("#FFFFFF"),
  filters: jsonb("filters").notNull(), // Store filters as JSON
  isDefault: boolean("is_default").default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertCustomViewSchema = createInsertSchema(customViews).pick({
  userId: true,
  name: true,
  icon: true,
  color: true,
  filters: true,
  isDefault: true,
  sortOrder: true,
});

export type CustomView = typeof customViews.$inferSelect;
export type InsertCustomView = z.infer<typeof insertCustomViewSchema>;

// Request and Response types for AI
export interface AssistantRequest {
  message: string;
  userId: number;
}

export interface AssistantResponse {
  reply: string;
  actions?: {
    type: string;
    data: any;
  }[];
}

export interface ConversationAnalysisResponse {
  category: string;
  keywords: string[];
  confidence: number;
}
