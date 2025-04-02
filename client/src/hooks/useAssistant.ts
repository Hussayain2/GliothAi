import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { AssistantResponse } from "@shared/schema";

export type MessageType = {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
};

export type FollowUpOption = {
  text: string;
  action: string;
};

export function useAssistant() {
  const queryClient = useQueryClient();
  const [messages, setMessages] = useState<MessageType[]>([
    {
      id: "welcome",
      content: "Hello! I'm Glioth, your AI assistant. How can I help you today?",
      sender: "ai",
      timestamp: new Date()
    }
  ]);
  const [followUpOptions, setFollowUpOptions] = useState<FollowUpOption[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Mutation for sending messages to the assistant API
  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest(
        'POST',
        '/api/assistant/message',
        { message, userId: 1 } // Using userId 1 for demo
      );
      return await response.json() as AssistantResponse;
    },
    onSuccess: (data) => {
      const aiMessage: MessageType = {
        id: `ai-${Date.now()}`,
        content: data.reply,
        sender: "ai",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
      
      // Check if we need to show follow-up options
      if (data.actions && data.actions.length > 0) {
        const followUps: FollowUpOption[] = [];
        
        // Generate follow-up options based on actions
        data.actions.forEach(action => {
          if (action.type === 'create_task' && action.data.title) {
            followUps.push({
              text: `Yes, create task "${action.data.title}"`,
              action: "create_task"
            });
          } else if (action.type === 'create_invoice' && action.data.recipient) {
            followUps.push({
              text: `Yes, send invoice to ${action.data.recipient}`,
              action: "create_invoice"
            });
          }
        });
        
        if (followUps.length > 0) {
          setFollowUpOptions(followUps);
        }
      }
      
      // Invalidate relevant queries that might have been affected by the AI actions
      queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
      queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
    }
  });
  
  // Function to send a message
  const sendMessage = (content: string) => {
    // Add user message to the list
    const userMessage: MessageType = {
      id: `user-${Date.now()}`,
      content,
      sender: "user",
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setFollowUpOptions([]);
    setIsTyping(true);
    
    // Send to API
    sendMessageMutation.mutate(content);
  };
  
  // Function to handle follow-up selection
  const handleFollowUp = (option: FollowUpOption) => {
    // Add the follow-up as a user message
    sendMessage(option.text);
  };
  
  // Function to clear conversation
  const clearConversation = () => {
    setMessages([{
      id: "welcome",
      content: "Hello! I'm Glioth, your AI assistant. How can I help you today?",
      sender: "ai",
      timestamp: new Date()
    }]);
    setFollowUpOptions([]);
  };
  
  return {
    messages,
    isTyping,
    followUpOptions,
    sendMessage,
    handleFollowUp,
    clearConversation,
    isPending: sendMessageMutation.isPending
  };
}
