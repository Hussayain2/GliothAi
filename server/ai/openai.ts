import OpenAI from "openai";
import { AssistantRequest, AssistantResponse } from "@shared/schema";

interface ConversationAnalysisResponse {
  category: string;
  keywords: string[];
  confidence: number;
}

// The newest OpenAI model is "gpt-4o" which was released May 13, 2024. Do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "dummy-key-for-development" });

/**
 * Process user message and generate assistant response
 */
export async function processAssistantMessage(request: AssistantRequest): Promise<AssistantResponse> {
  try {
    const { message } = request;
    
    // Process the user message with OpenAI
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are Glioth, an AI assistant for a business management platform. 
          You can help with tasks, communications, form creation, and scheduling.
          If you detect a command to create a task, book an appointment, send a message, or create an invoice,
          return the appropriate action data in your response.
          
          Format your response as JSON with the following structure:
          {
            "reply": "Your conversational response to the user",
            "actions": [
              {
                "type": "create_task|send_message|create_invoice|book_appointment",
                "data": { ... action specific data ... }
              }
            ]
          }`
        },
        { role: "user", content: message }
      ],
      response_format: { type: "json_object" }
    });

    // Parse the response content
    const content = response.choices[0].message.content;
    const parsedResponse = JSON.parse(content || "{}");
    
    return {
      reply: parsedResponse.reply || "I'm not sure how to respond to that.",
      actions: parsedResponse.actions || []
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    return {
      reply: "I'm sorry, I encountered an error processing your request. Please try again later."
    };
  }
}

/**
 * Generate a response based on the conversation context and user query
 */
export async function generateConversationReply(
  conversationHistory: { sender: string; content: string }[],
  userQuery: string
): Promise<string> {
  try {
    // Format the conversation history for the API
    const messages = [
      {
        role: "system",
        content: `You are an AI assistant that helps business professionals respond to messages.
        Generate a professional, helpful response to the latest message based on the conversation history.`
      },
      ...conversationHistory.map(msg => ({
        role: msg.sender === "user" ? "assistant" as const : "user" as const,
        content: msg.content
      })),
      { role: "user" as const, content: `Please suggest a response to: "${userQuery}"` }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      // Type assertion to fix TypeScript error
      messages: messages as any,
      max_tokens: 250
    });

    return response.choices[0].message.content || "I'm not sure how to respond to that.";
  } catch (error) {
    console.error("Error generating conversation reply:", error);
    return "I couldn't generate a response. Please try again.";
  }
}

/**
 * Analyze a conversation and categorize it using AI
 */
export async function analyzeConversation(
  messageContents: string[]
): Promise<ConversationAnalysisResponse> {
  try {
    const joinedMessages = messageContents.join("\n\n");
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      // Type assertion to fix TypeScript error
      messages: [
        {
          role: "system",
          content: `You are an AI that specializes in categorizing conversations in a clinical setting.
          
          Analyze the provided conversation content and categorize it into one of these categories:
          - support (technical issues, help requests)
          - finance (billing, invoices, payments)
          - clinical (patient care, medical information)
          - sales (inquiries about services, new client requests)
          - administrative (scheduling, general questions)
          
          Also extract 3-5 key keywords from the conversation that helped with categorization.
          
          Provide a confidence score from 0.0 to 1.0 for your categorization.
          
          Format your response as JSON with the following structure:
          {
            "category": "one of the above categories",
            "keywords": ["keyword1", "keyword2", "keyword3"],
            "confidence": 0.85 // a number between 0 and 1
          }`
        },
        {
          role: "user",
          content: joinedMessages
        }
      ] as any,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    const parsedResponse = JSON.parse(content || "{}");
    
    return {
      category: parsedResponse.category || "uncategorized",
      keywords: parsedResponse.keywords || [],
      confidence: parsedResponse.confidence || 0.0
    };
  } catch (error) {
    console.error("Error analyzing conversation:", error);
    return {
      category: "uncategorized",
      keywords: [],
      confidence: 0.0
    };
  }
}
