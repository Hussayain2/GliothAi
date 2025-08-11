// Import as ESM
import * as ImapModule from 'imap';
import { simpleParser } from 'mailparser';

// Create IMAP constructor properly
const Imap = ImapModule.default || ImapModule;
import { storage } from '../storage';
import { EmailAccount } from '@shared/schema';
import { getRandomColor } from '../utils';

// Helper function to generate initials from a name
function generateInitials(name: string): string {
  if (!name) return '?';
  
  const parts = name.trim().split(/\s+/);
  
  if (parts.length === 1) {
    // Single name, return first letter
    return parts[0].charAt(0).toUpperCase();
  } else {
    // Multiple names, return first letter of first and last name
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
}

// Interface for email message data
export interface EmailData {
  id: string;
  threadId: string;
  from: string;
  fromName: string;
  to: string[];
  toNames: string[];
  subject: string;
  date: Date;
  body: string;
  isRead: boolean;
  hasAttachments: boolean;
}

// Test the connection to an email account
export async function testEmailConnection(accountId: number): Promise<boolean> {
  try {
    const account = await storage.getEmailAccount(accountId);
    if (!account) {
      throw new Error('Email account not found');
    }

    // Create IMAP connection with options to accept self-signed certificates
    const imap = new Imap({
      user: account.username,
      password: account.password,
      host: account.host,
      port: account.port,
      tls: account.useSSL,
      tlsOptions: { 
        rejectUnauthorized: false  // Accept self-signed certificates
      }
    });

    // Test connection
    return new Promise<boolean>((resolve) => {
      imap.once('ready', async () => {
        await storage.updateEmailConnectionStatus(accountId, 'connected');
        imap.end();
        resolve(true);
      });

      imap.once('error', async (err: Error) => {
        await storage.updateEmailConnectionStatus(accountId, 'error', err.message);
        resolve(false);
      });

      imap.connect();
    });
  } catch (error: unknown) {
    console.error('Connection error:', error);
    if (error instanceof Error) {
      await storage.updateEmailConnectionStatus(accountId, 'error', error.message);
    } else {
      await storage.updateEmailConnectionStatus(accountId, 'error', String(error));
    }
    return false;
  }
}

// Fetch inbox messages in real-time without storing them persistently
export async function fetchInboxMessages(accountId: number, limit = 50): Promise<EmailData[]> {
  const account = await storage.getEmailAccount(accountId);
  if (!account) {
    throw new Error('Email account not found');
  }

  // Update status to connecting
  await storage.updateEmailConnectionStatus(accountId, 'connecting');

  // Create IMAP connection with options to accept self-signed certificates
  const imap = new Imap({
    user: account.username,
    password: account.password,
    host: account.host,
    port: account.port,
    tls: account.useSSL,
    tlsOptions: { 
      rejectUnauthorized: false  // Accept self-signed certificates
    }
  });

  try {
    // Connect to email server
    return new Promise<EmailData[]>((resolve, reject) => {
      const emails: EmailData[] = [];

      imap.once('ready', async () => {
        try {
          await storage.updateEmailConnectionStatus(accountId, 'connected');
          
          // Open inbox
          await openMailbox(imap, 'INBOX');
          
          // Search for the most recent messages
          const results = await searchMailbox(imap, [['ALL']]);
          
          // Sort in reverse order (newest first) and limit
          const sortedIds = results.sort((a, b) => b - a).slice(0, limit);
          
          if (sortedIds.length === 0) {
            imap.end();
            resolve([]);
            return;
          }
          
          // Fetch messages
          const fetch = imap.fetch(sortedIds, { bodies: '', markSeen: false });
          
          fetch.on('message', (msg: Imap.ImapMessage) => {
            let buffer = '';
            let messageId = '';
            let isRead = false;
            
            msg.on('body', (stream: NodeJS.ReadableStream) => {
              stream.on('data', (chunk: Buffer) => {
                buffer += chunk.toString('utf8');
              });
            });
            
            msg.once('attributes', (attrs: Imap.ImapMessageAttributes) => {
              messageId = attrs.uid?.toString() || '';
              // Check if message is read
              isRead = attrs.flags?.includes('\\Seen') || false;
            });
            
            msg.once('end', async () => {
              try {
                // Parse the email
                const parsedEmail = await simpleParser(buffer);
                
                // Get sender information
                const from = parsedEmail.from?.value[0]?.address || '';
                const fromName = parsedEmail.from?.value[0]?.name || '';
                
                // Get recipient information
                const toAddresses: string[] = [];
                const toNames: string[] = [];
                
                if (parsedEmail.to) {
                  if (Array.isArray(parsedEmail.to.value)) {
                    for (const to of parsedEmail.to.value) {
                      if (to.address) toAddresses.push(to.address);
                      if (to.name) toNames.push(to.name);
                      else if (to.address) toNames.push(to.address);
                    }
                  } else if (parsedEmail.to.value) {
                    if (parsedEmail.to.value.address) toAddresses.push(parsedEmail.to.value.address);
                    if (parsedEmail.to.value.name) toNames.push(parsedEmail.to.value.name);
                    else if (parsedEmail.to.value.address) toNames.push(parsedEmail.to.value.address);
                  }
                }
                
                // Create email data object
                const emailData: EmailData = {
                  id: parsedEmail.messageId || `temp-${Date.now()}-${Math.random()}`,
                  threadId: parsedEmail.messageId || `temp-${Date.now()}-${Math.random()}`,
                  from,
                  fromName,
                  to: toAddresses,
                  toNames,
                  subject: parsedEmail.subject || '(No Subject)',
                  date: parsedEmail.date || new Date(),
                  body: parsedEmail.text || parsedEmail.html || '',
                  isRead,
                  hasAttachments: Array.isArray(parsedEmail.attachments) && parsedEmail.attachments.length > 0
                };
                
                emails.push(emailData);
              } catch (err) {
                console.error('Error processing email:', err);
              }
            });
          });
          
          fetch.once('error', (err: Error) => {
            reject(err);
          });
          
          fetch.once('end', () => {
            imap.end();
            resolve(emails);
          });
        } catch (error: unknown) {
          imap.end();
          if (error instanceof Error) {
            await storage.updateEmailConnectionStatus(accountId, 'error', error.message);
          } else {
            await storage.updateEmailConnectionStatus(accountId, 'error', String(error));
          }
          reject(error);
        }
      });

      imap.once('error', async (err: Error) => {
        await storage.updateEmailConnectionStatus(accountId, 'error', err.message);
        reject(err);
      });

      imap.connect();
    });
  } catch (error: unknown) {
    console.error('Error fetching emails:', error);
    if (error instanceof Error) {
      await storage.updateEmailConnectionStatus(accountId, 'error', error.message);
    } else {
      await storage.updateEmailConnectionStatus(accountId, 'error', String(error));
    }
    throw error;
  }
}

// Open a mailbox
function openMailbox(imap: Imap, mailbox: string): Promise<Imap.Box> {
  return new Promise((resolve, reject) => {
    imap.openBox(mailbox, true, (err, box) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(box);
    });
  });
}

// Search for messages in the mailbox
function searchMailbox(imap: Imap, criteria: any[]): Promise<number[]> {
  return new Promise((resolve, reject) => {
    imap.search(criteria, (err, results) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(results);
    });
  });
}

// Import messages into conversations (for viewing in the UI)
export async function importEmailsAsConversations(accountId: number, emailsToImport: EmailData[]): Promise<number> {
  try {
    const account = await storage.getEmailAccount(accountId);
    if (!account) {
      throw new Error('Email account not found');
    }
    
    // Group emails by contact (simplified thread handling)
    const contactMap = new Map<string, EmailData[]>();
    
    for (const email of emailsToImport) {
      let contactEmail = '';
      let contactName = '';
      
      // If the user is the recipient, sender is the contact
      if (email.to.includes(account.email)) {
        contactEmail = email.from;
        contactName = email.fromName || email.from.split('@')[0];
      } 
      // If the user is the sender, first recipient is the contact
      else if (email.from === account.email) {
        contactEmail = email.to[0] || '';
        contactName = email.toNames[0] || contactEmail.split('@')[0];
      }
      
      if (contactEmail) {
        if (!contactMap.has(contactEmail)) {
          contactMap.set(contactEmail, []);
        }
        const emails = contactMap.get(contactEmail);
        if (emails) {
          emails.push(email);
        }
      }
    }
    
    let newConversationsCount = 0;
    
    // Create conversations for each contact
    for (const [contactEmail, emails] of contactMap.entries()) {
      const contactName = emails[0].fromName || contactEmail.split('@')[0];
      const sortedEmails = [...emails].sort((a: EmailData, b: EmailData) => 
        a.date.getTime() - b.date.getTime()
      );
      const latestEmail = sortedEmails[sortedEmails.length - 1];
      
      // Generate contact info
      const contactInitials = generateInitials(contactName);
      const contactBgColor = getRandomColor();
      
      // Create conversation
      const conversation = await storage.createConversation({
        userId: account.userId,
        contactName,
        contactInitials,
        contactBgColor,
        channelType: 'email',
        source: 'email',
        lastMessage: latestEmail.subject,
        lastMessageTime: latestEmail.date,
        isUnread: !latestEmail.isRead,
        category: 'uncategorized',
        keywords: [],
        aiConfidence: '0.0'
      });
      
      // Add messages to conversation
      for (const email of sortedEmails) {
        const isFromContact = email.from !== account.email;
        
        await storage.createMessage({
          userId: account.userId,
          conversationId: conversation.id,
          content: `Subject: ${email.subject}\n\n${email.body}`,
          sender: isFromContact ? 'contact' : 'user',
          timestamp: email.date,
        });
      }
      
      newConversationsCount++;
    }
    
    return newConversationsCount;
  } catch (error) {
    console.error('Error importing emails as conversations:', error);
    throw error;
  }
}