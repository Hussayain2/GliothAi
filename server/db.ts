import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import pg from 'pg';
import * as schema from '@shared/schema';

const { Pool } = pg;

// Create a PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });

// Function to run migrations and initialize the database
export async function initializeDatabase() {
  try {
    console.log('Initializing database...');
    
    // Create tables from our schema
    await db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        display_name TEXT NOT NULL,
        email TEXT NOT NULL,
        avatar_initials TEXT NOT NULL,
        avatar_bg TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS conversations (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        contact_name TEXT NOT NULL,
        contact_initials TEXT NOT NULL,
        contact_bg_color TEXT NOT NULL,
        channel_type TEXT NOT NULL,
        last_message TEXT,
        last_message_time TIMESTAMP,
        is_unread BOOLEAN DEFAULT FALSE
      );

      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        content TEXT NOT NULL,
        sender TEXT NOT NULL,
        timestamp TIMESTAMP NOT NULL DEFAULT NOW(),
        conversation_id INTEGER NOT NULL REFERENCES conversations(id)
      );

      CREATE TABLE IF NOT EXISTS forms (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        title TEXT NOT NULL,
        type TEXT NOT NULL,
        content JSONB NOT NULL,
        status TEXT,
        recipient TEXT,
        amount TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
        is_template BOOLEAN DEFAULT FALSE,
        created_by TEXT DEFAULT 'user'
      );

      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        title TEXT NOT NULL,
        description TEXT,
        due_date TIMESTAMP,
        is_completed BOOLEAN DEFAULT FALSE,
        priority TEXT DEFAULT 'normal',
        related_to JSONB,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    console.log('Database initialized successfully');
    
    // Check if we need to seed the database
    const userCount = await db.select().from(schema.users).execute();
    
    if (userCount.length === 0) {
      console.log('Seeding database with initial data...');
      await seedDatabase();
      console.log('Database seeded successfully');
    }
    
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    return false;
  }
}

// Function to seed the database with initial data
async function seedDatabase() {
  try {
    // Create demo user
    const [user] = await db.insert(schema.users).values({
      username: "johnsmith",
      password: "password123",
      displayName: "John Smith",
      email: "john@example.com",
      avatarInitials: "JS",
      avatarBg: "primary-200"
    }).returning();
    
    // Create sample conversations
    const [conversation1] = await db.insert(schema.conversations).values({
      userId: user.id,
      contactName: "Lucy Smith",
      contactInitials: "L",
      contactBgColor: "blue-100",
      channelType: "email",
      lastMessage: "Confirming my appointment for today at 4pm...",
      lastMessageTime: new Date(),
      isUnread: false
    }).returning();
    
    const [conversation2] = await db.insert(schema.conversations).values({
      userId: user.id,
      contactName: "David Johnson",
      contactInitials: "D",
      contactBgColor: "green-100",
      channelType: "whatsapp",
      lastMessage: "Thanks for sending over the invoice. I've processed the payment...",
      lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isUnread: false
    }).returning();
    
    const [conversation3] = await db.insert(schema.conversations).values({
      userId: user.id,
      contactName: "Maria Garcia",
      contactInitials: "M",
      contactBgColor: "purple-100",
      channelType: "sms",
      lastMessage: "I'd like to reschedule my appointment from next week to...",
      lastMessageTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      isUnread: false
    }).returning();
    
    // Create sample messages
    await db.insert(schema.messages).values({
      userId: user.id,
      content: "Hi there, I'd like to confirm my appointment for today at 4pm. Is that still available?",
      sender: "contact",
      conversationId: conversation1.id
    });
    
    await db.insert(schema.messages).values({
      userId: user.id,
      content: "Yes, Lucy! Your appointment for 4:00 PM today is confirmed. Is there anything specific you'd like to discuss during our session?",
      sender: "user",
      conversationId: conversation1.id
    });
    
    // Create sample forms
    await db.insert(schema.forms).values({
      userId: user.id,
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
    
    await db.insert(schema.forms).values({
      userId: user.id,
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
    
    await db.insert(schema.forms).values({
      userId: user.id,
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
    
    // Create sample tasks
    await db.insert(schema.tasks).values({
      userId: user.id,
      title: "Prepare for Lucy's 4:00 PM appointment",
      description: "Review past appointments and prepare necessary materials",
      dueDate: new Date(new Date().setHours(16, 0, 0, 0)),
      isCompleted: false,
      priority: "normal",
      relatedTo: { type: "conversation", id: conversation1.id }
    });
    
    await db.insert(schema.tasks).values({
      userId: user.id,
      title: "Review quarterly reports",
      description: "Go through Q2 financial reports and prepare summary",
      dueDate: new Date(),
      isCompleted: false,
      priority: "high"
    });
    
    await db.insert(schema.tasks).values({
      userId: user.id,
      title: "Send welcome package to Maria",
      description: "Email onboarding materials to new client",
      dueDate: new Date(),
      isCompleted: true,
      priority: "normal",
      relatedTo: { type: "conversation", id: conversation3.id }
    });
    
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}