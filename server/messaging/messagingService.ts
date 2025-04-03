import { storage } from '../storage';
import { Conversation } from '@shared/schema';
import axios from 'axios';
import * as nodemailer from 'nodemailer';

// Interface for message sending result
export interface MessageSendResult {
  success: boolean;
  externalMessageId?: string;
  error?: string;
}

// Interface for message metadata
export interface MessageMetadata {
  externalId: string;
  timestamp: Date;
  platform: string;
  delivered: boolean;
  read?: boolean;
}

// Messaging service to handle sending messages to different platforms
export class MessagingService {
  // Send a message based on the conversation channel type
  static async sendMessage(conversationId: number, content: string, userId: number): Promise<MessageSendResult> {
    try {
      // Fetch the conversation
      const conversation = await storage.getConversation(conversationId);
      if (!conversation) {
        throw new Error('Conversation not found');
      }

      // Different handling based on channel type
      let result: MessageSendResult;
      
      switch (conversation.channelType) {
        case 'email':
          result = await this.sendEmailMessage(conversation, content, userId);
          break;
        case 'whatsapp':
          result = await this.sendWhatsAppMessage(conversation, content, userId);
          break;
        case 'messenger':
          result = await this.sendMessengerMessage(conversation, content, userId);
          break;
        case 'internal':
          // For internal messages, we send a mock success
          result = { success: true, externalMessageId: `internal-${Date.now()}` };
          break;
        default:
          throw new Error(`Unsupported channel type: ${conversation.channelType}`);
      }

      // If message was sent successfully, update the conversation metadata
      // But we DON'T store the actual message content
      if (result.success) {
        // Update conversation with latest message metadata
        // Store only a reference that a message was sent, not the content itself
        await storage.updateConversation(conversationId, {
          lastMessage: "Message sent", // Generic placeholder instead of actual content
          lastMessageTime: new Date(),
          isUnread: false // User has seen the conversation
        });
      }

      return result;
    } catch (error) {
      console.error('Error sending message:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  // Send an email message
  private static async sendEmailMessage(conversation: Conversation, content: string, userId: number): Promise<MessageSendResult> {
    try {
      // Find the email account associated with this user
      const emailAccounts = await storage.getEmailAccounts(userId);
      if (emailAccounts.length === 0) {
        throw new Error('No email account configured for this user');
      }
      
      // For simplicity, use the first email account
      const emailAccount = emailAccounts[0];
      
      // Extract recipient email from conversation metadata
      // In a real implementation, this should be stored in the conversation metadata
      const recipientEmail = conversation.contactName.includes('@') 
        ? conversation.contactName 
        : `${conversation.contactName.replace(/\s+/g, '.')}@example.com`;
      
      // Create email transporter
      const transporter = nodemailer.createTransport({
        service: emailAccount.host, // Using service instead of host
        auth: {
          user: emailAccount.username,
          pass: emailAccount.password,
        },
        tls: {
          rejectUnauthorized: false, // Accept self-signed certificates
        },
      });

      // Send email
      const info = await transporter.sendMail({
        from: emailAccount.email,
        to: recipientEmail,
        subject: 'Re: Conversation from your platform',
        text: content,
        html: `<p>${content.replace(/\n/g, '<br>')}</p>`,
      });

      return {
        success: true,
        externalMessageId: info.messageId,
      };
    } catch (error) {
      console.error('Error sending email:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  // Send a WhatsApp message
  private static async sendWhatsAppMessage(conversation: Conversation, content: string, userId: number): Promise<MessageSendResult> {
    try {
      // Find the WhatsApp account associated with this user
      const whatsappAccounts = await storage.getWhatsappAccounts(userId);
      if (whatsappAccounts.length === 0) {
        throw new Error('No WhatsApp account configured for this user');
      }
      
      // For simplicity, use the first WhatsApp account
      const whatsappAccount = whatsappAccounts[0];
      
      // In a real implementation, the phone number should be stored in the conversation
      // Here we assume it's extractable from the contact name or contact identifier
      const recipientPhone = conversation.contactName.replace(/\D/g, '') || '123456789';
      
      // Call the WhatsApp Business API
      // Note: This is a placeholder implementation
      const response = await axios.post('https://graph.facebook.com/v16.0/whatsapp_business_account_id/messages', {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipientPhone,
        type: 'text',
        text: {
          body: content
        }
      }, {
        headers: {
          'Authorization': `Bearer ${whatsappAccount.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      // In a real implementation, extract the message ID from the WhatsApp API response
      return {
        success: true,
        externalMessageId: response.data?.messages?.[0]?.id || `whatsapp-${Date.now()}`
      };
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      
      // For demo purposes, fake success in development
      if (process.env.NODE_ENV === 'development') {
        return {
          success: true,
          externalMessageId: `whatsapp-mock-${Date.now()}`
        };
      }
      
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  // Send a Messenger message
  private static async sendMessengerMessage(conversation: Conversation, content: string, userId: number): Promise<MessageSendResult> {
    try {
      // Find the Messenger account associated with this user
      const messengerAccounts = await storage.getMessengerAccounts(userId);
      if (messengerAccounts.length === 0) {
        throw new Error('No Messenger account configured for this user');
      }
      
      // For simplicity, use the first Messenger account
      const messengerAccount = messengerAccounts[0];
      
      // In a real implementation, this ID should be stored in the conversation
      const recipientId = conversation.contactName.replace(/\D/g, '') || '123456789';
      
      // Call the Messenger API
      // Note: This is a placeholder implementation
      const response = await axios.post(`https://graph.facebook.com/v16.0/me/messages`, {
        recipient: {
          id: recipientId
        },
        message: {
          text: content
        }
      }, {
        headers: {
          'Authorization': `Bearer ${messengerAccount.accessToken}`,
          'Content-Type': 'application/json'
        },
        params: {
          access_token: messengerAccount.accessToken
        }
      });

      // In a real implementation, extract the message ID from the Messenger API response
      return {
        success: true,
        externalMessageId: response.data?.message_id || `messenger-${Date.now()}`
      };
    } catch (error) {
      console.error('Error sending Messenger message:', error);
      
      // For demo purposes, fake success in development
      if (process.env.NODE_ENV === 'development') {
        return {
          success: true,
          externalMessageId: `messenger-mock-${Date.now()}`
        };
      }
      
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
}