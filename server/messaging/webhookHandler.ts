import { Request, Response } from 'express';
import { storage } from '../storage';
import { Conversation } from '@shared/schema';

// Interface for standardized webhook message
interface WebhookMessage {
  platform: string;
  sender: {
    id: string;
    name?: string;
  };
  recipient: {
    id: string;
  };
  content: string;
  timestamp: Date;
  messageId: string;
}

// Webhook handler to process incoming messages from different platforms
export class WebhookHandler {
  
  // Handle WhatsApp webhook
  static async handleWhatsAppWebhook(req: Request, res: Response): Promise<void> {
    try {
      const { body } = req;
      
      // Verify webhook with Meta
      if (req.query['hub.mode'] === 'subscribe' && 
          req.query['hub.verify_token'] === process.env.WHATSAPP_VERIFY_TOKEN) {
        res.status(200).send(req.query['hub.challenge']);
        return;
      }
      
      // Process incoming message
      if (body.object === 'whatsapp_business_account') {
        if (body.entry && Array.isArray(body.entry)) {
          for (const entry of body.entry) {
            const changes = entry.changes || [];
            for (const change of changes) {
              if (change.field === 'messages') {
                const messages = change.value?.messages || [];
                for (const message of messages) {
                  if (message.type !== 'text') continue; // Handle only text messages for now
                  
                  // Extract WhatsApp account ID from metadata
                  const whatsappPhoneNumberId = change.value?.metadata?.phone_number_id;
                  if (!whatsappPhoneNumberId) continue;
                  
                  // Find the WhatsApp account in our system
                  const whatsappAccounts = await storage.getWhatsappAccounts(0); // Get all accounts
                  const whatsappAccount = whatsappAccounts.find(a => a.phoneNumber === whatsappPhoneNumberId);
                  if (!whatsappAccount) continue;
                  
                  // Extract message data
                  const standardMessage: WebhookMessage = {
                    platform: 'whatsapp',
                    sender: {
                      id: message.from,
                      name: message.from, // Use phone number as name
                    },
                    recipient: {
                      id: whatsappPhoneNumberId,
                    },
                    content: message.text?.body || '',
                    timestamp: new Date(parseInt(message.timestamp) * 1000),
                    messageId: message.id,
                  };
                  
                  // Process the standardized message
                  await this.processIncomingMessage(standardMessage, whatsappAccount.userId);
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
      console.error('WhatsApp webhook error:', error);
      res.sendStatus(500);
    }
  }
  
  // Handle Messenger webhook
  static async handleMessengerWebhook(req: Request, res: Response): Promise<void> {
    try {
      const { body } = req;
      
      // Verify webhook with Facebook
      if (req.query['hub.mode'] === 'subscribe' && 
          req.query['hub.verify_token'] === process.env.MESSENGER_VERIFY_TOKEN) {
        res.status(200).send(req.query['hub.challenge']);
        return;
      }
      
      // Process incoming message
      if (body.object === 'page') {
        if (body.entry && Array.isArray(body.entry)) {
          for (const entry of body.entry) {
            const messagingEvents = entry.messaging || [];
            for (const event of messagingEvents) {
              // Only process messages with text
              if (event.message && event.message.text) {
                const pageId = entry.id;
                
                // Find the Messenger account in our system
                const messengerAccounts = await storage.getMessengerAccounts(0); // Get all accounts
                const messengerAccount = messengerAccounts.find(a => a.pageId === pageId);
                if (!messengerAccount) continue;
                
                // Extract message data
                const standardMessage: WebhookMessage = {
                  platform: 'messenger',
                  sender: {
                    id: event.sender.id,
                    name: event.sender.name || event.sender.id,
                  },
                  recipient: {
                    id: event.recipient.id,
                  },
                  content: event.message.text,
                  timestamp: new Date(event.timestamp),
                  messageId: event.message.mid,
                };
                
                // Process the standardized message
                await this.processIncomingMessage(standardMessage, messengerAccount.userId);
              }
            }
          }
        }
        
        res.status(200).send('EVENT_RECEIVED');
      } else {
        res.sendStatus(404);
      }
    } catch (error) {
      console.error('Messenger webhook error:', error);
      res.sendStatus(500);
    }
  }
  
  // Handle email webhook - for a service like SendGrid, Mailgun, etc.
  static async handleEmailWebhook(req: Request, res: Response): Promise<void> {
    try {
      const { body } = req;
      
      // Extract email data (format will depend on the service you're using)
      // This is a simplified example
      const emailData = {
        from: body.from || body.sender,
        to: body.to || body.recipient,
        subject: body.subject,
        textContent: body.text || body.content,
        messageId: body.messageId,
        timestamp: new Date(),
      };
      
      // Find the email account in our system
      // This would require mapping the recipient email to your user's email account
      const emailAccounts = await storage.getEmailAccounts(0); // Get all accounts
      const emailAccount = emailAccounts.find(a => a.email === emailData.to);
      if (!emailAccount) {
        res.status(404).send('Email account not found');
        return;
      }
      
      // Create standardized message
      const standardMessage: WebhookMessage = {
        platform: 'email',
        sender: {
          id: emailData.from,
          name: emailData.from,
        },
        recipient: {
          id: emailData.to,
        },
        content: `Subject: ${emailData.subject}\n\n${emailData.textContent}`,
        timestamp: emailData.timestamp,
        messageId: emailData.messageId,
      };
      
      // Process the standardized message
      await this.processIncomingMessage(standardMessage, emailAccount.userId);
      
      res.status(200).send('EMAIL_RECEIVED');
    } catch (error) {
      console.error('Email webhook error:', error);
      res.sendStatus(500);
    }
  }
  
  // General webhook endpoint for custom implementations
  static async handleGenericWebhook(req: Request, res: Response): Promise<void> {
    try {
      const { platform, data, apiKey } = req.body;
      
      // Validate API key (you would use a more secure approach in production)
      // This is just a placeholder
      if (!apiKey || apiKey !== process.env.WEBHOOK_API_KEY) {
        res.status(401).send('Unauthorized');
        return;
      }
      
      // Different handling based on platform
      switch (platform) {
        case 'slack':
        case 'discord':
        case 'telegram':
        case 'custom':
          // Process platform-specific data
          // This would need to be implemented for each platform
          res.status(200).send(`Webhook received for platform: ${platform}`);
          break;
          
        default:
          res.status(400).send('Unsupported platform');
      }
    } catch (error) {
      console.error('Generic webhook error:', error);
      res.sendStatus(500);
    }
  }
  
  // Process a standardized message from any platform
  private static async processIncomingMessage(message: WebhookMessage, userId: number): Promise<void> {
    try {
      // Find the conversation based on platform and sender
      let conversation: Conversation | undefined;
      
      // Get all conversations for this user
      const conversations = await storage.getConversations(userId);
      
      // Try to match the conversation based on platform-specific criteria
      switch (message.platform) {
        case 'whatsapp':
          // For WhatsApp, match by phone number (sender.id)
          conversation = conversations.find(c => 
            c.channelType === 'whatsapp' && c.contactName === message.sender.id
          );
          break;
          
        case 'messenger':
          // For Messenger, match by sender ID
          conversation = conversations.find(c => 
            c.channelType === 'messenger' && c.contactName === message.sender.id
          );
          break;
          
        case 'email':
          // For email, match by email address (sender.id)
          conversation = conversations.find(c => 
            c.channelType === 'email' && c.contactName === message.sender.id
          );
          break;
      }
      
      // If conversation doesn't exist, create a new one
      if (!conversation) {
        // Generate contact info
        const contactName = message.sender.name || message.sender.id;
        const contactInitials = contactName.substring(0, 2).toUpperCase();
        const contactBgColor = this.getRandomColor();
        
        // Create new conversation
        conversation = await storage.createConversation({
          userId,
          contactName,
          contactInitials,
          contactBgColor,
          channelType: message.platform,
          source: message.platform,
          lastMessage: "New message received", // Do not store the actual content
          lastMessageTime: message.timestamp,
          isUnread: true,
          category: 'uncategorized',
          keywords: [],
          aiConfidence: '0.0'
        });
      } else {
        // Update existing conversation metadata
        await storage.updateConversation(conversation.id, {
          lastMessage: "Message received", // Do not store the actual content
          lastMessageTime: message.timestamp,
          isUnread: true
        });
      }
      
      // We don't store the actual message content in our database
      // Instead, we just update the conversation metadata to show there was activity
      console.log(`Message from ${message.sender.id} on ${message.platform} processed. External message ID: ${message.messageId}`);
    } catch (error) {
      console.error('Error processing incoming message:', error);
    }
  }
  
  // Utility function to generate random color
  private static getRandomColor(): string {
    const colors = [
      'blue-100', 'green-100', 'purple-100', 'orange-100', 
      'red-100', 'teal-100', 'yellow-100', 'pink-100'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}