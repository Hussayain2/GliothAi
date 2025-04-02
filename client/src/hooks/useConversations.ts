import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Conversation, Message, InsertMessage } from "@shared/schema";
import { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export function useConversations() {
  const { activeConversation, setActiveConversation } = useContext(AppContext);
  const queryClient = useQueryClient();
  const [activeChannel, setActiveChannel] = useState<string>("all");
  
  // Fetch all conversations
  const { 
    data: conversations, 
    isLoading: isLoadingConversations, 
    error: conversationsError 
  } = useQuery<Conversation[]>({
    queryKey: ['/api/conversations'],
  });
  
  // Fetch messages for active conversation
  const { 
    data: messages, 
    isLoading: isLoadingMessages, 
    error: messagesError 
  } = useQuery<Message[]>({
    queryKey: ['/api/conversations', activeConversation?.id, 'messages'],
    enabled: !!activeConversation,
  });
  
  // Mutation for sending a message
  const sendMessageMutation = useMutation({
    mutationFn: async (message: InsertMessage) => {
      const response = await apiRequest('POST', '/api/messages', message);
      return await response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch messages for this conversation
      queryClient.invalidateQueries({ 
        queryKey: ['/api/conversations', activeConversation?.id, 'messages'] 
      });
      
      // Invalidate the conversations list to update last message
      queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
    }
  });
  
  // Mutation for getting suggested replies
  const suggestReplyMutation = useMutation({
    mutationFn: async (conversationId: number) => {
      const response = await apiRequest(
        'POST', 
        '/api/assistant/suggest-reply', 
        { conversationId }
      );
      return await response.json();
    }
  });

  // Function to select a conversation
  const selectConversation = (conversation: Conversation) => {
    setActiveConversation(conversation);
  };
  
  // Function to send a message in the active conversation
  const sendMessage = (content: string) => {
    if (!activeConversation) return;
    
    sendMessageMutation.mutate({
      userId: 1, // Using userId 1 for demo
      content,
      sender: "user",
      conversationId: activeConversation.id
    });
  };
  
  // Function to get AI suggestion for reply
  const getSuggestedReply = () => {
    if (!activeConversation) return;
    
    suggestReplyMutation.mutate(activeConversation.id);
  };
  
  // Filter conversations by channel
  const filteredConversations = activeChannel === "all" 
    ? conversations 
    : conversations?.filter(conv => conv.channelType === activeChannel);

  return {
    conversations: filteredConversations,
    messages,
    activeConversation,
    activeChannel,
    isLoadingConversations,
    isLoadingMessages,
    conversationsError,
    messagesError,
    selectConversation,
    setActiveChannel,
    sendMessage,
    isSendingMessage: sendMessageMutation.isPending,
    suggestedReply: suggestReplyMutation.data?.reply,
    getSuggestedReply,
    isSuggestingReply: suggestReplyMutation.isPending
  };
}
