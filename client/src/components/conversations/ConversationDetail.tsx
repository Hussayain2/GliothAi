import { useState, useRef, useEffect } from "react";
import { Conversation, Message } from "@shared/schema";
import { format } from "date-fns";
import { useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Phone, 
  Video, 
  MoreVertical,
  Paperclip,
  Smile,
  Send
} from "lucide-react";

interface ConversationDetailProps {
  conversation: Conversation;
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (content: string) => void;
  isSending: boolean;
  suggestedReply?: string;
  onGetSuggestion: () => void;
  isSuggesting: boolean;
}

export default function ConversationDetail({
  conversation,
  messages,
  isLoading,
  onSendMessage,
  isSending,
  suggestedReply,
  onGetSuggestion,
  isSuggesting
}: ConversationDetailProps) {
  const { currentUser } = useContext(AppContext);
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  // Use suggested reply when available
  useEffect(() => {
    if (suggestedReply) {
      setMessageInput(suggestedReply);
    }
  }, [suggestedReply]);
  
  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [messageInput]);
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim() === "" || isSending) return;
    
    onSendMessage(messageInput);
    setMessageInput("");
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };
  
  // Format timestamp in message bubbles
  const formatMessageTime = (timestamp: Date) => {
    return format(new Date(timestamp), "h:mm a");
  };

  return (
    <>
      {/* Conversation header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center">
          <div className={`w-10 h-10 rounded-full bg-${conversation.contactBgColor} text-${conversation.contactBgColor.split('-')[0]}-600 flex items-center justify-center font-medium text-lg`}>
            {conversation.contactInitials}
          </div>
          <div className="ml-3">
            <div className="font-medium text-gray-900">{conversation.contactName}</div>
            <div className="text-xs text-gray-500 flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1.5"></span>
              Online • via {conversation.channelType.charAt(0).toUpperCase() + conversation.channelType.slice(1)}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-700">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-700">
            <Video className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-700">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
        <div className="mb-4 text-xs text-center text-gray-500">Today</div>
        
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-start">
                <Skeleton className="h-8 w-8 rounded-full mr-2" />
                <div className="space-y-2">
                  <Skeleton className="h-20 w-64 rounded-lg" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex items-start ${message.sender === 'user' ? 'justify-end' : ''}`}>
                {message.sender !== 'user' && (
                  <div className={`w-8 h-8 rounded-full bg-${conversation.contactBgColor} text-${conversation.contactBgColor.split('-')[0]}-600 flex items-center justify-center font-medium text-sm mr-2`}>
                    {conversation.contactInitials}
                  </div>
                )}
                
                <div className={`p-3 rounded-lg shadow-sm max-w-[80%] ${
                  message.sender === 'user' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-white text-gray-800'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <div className={`mt-1 text-xs ${message.sender === 'user' ? 'text-primary-100' : 'text-gray-500'}`}>
                    {formatMessageTime(message.timestamp)}
                  </div>
                </div>
                
                {message.sender === 'user' && (
                  <div className={`w-8 h-8 rounded-full bg-${currentUser?.avatarBg} text-primary-600 flex items-center justify-center font-medium text-sm ml-2`}>
                    {currentUser?.avatarInitials}
                  </div>
                )}
              </div>
            ))}
            
            {messages.length > 0 && messages[messages.length - 1].sender === 'contact' && (
              <div className="bg-gray-100 text-gray-600 rounded-lg p-2 text-xs text-center max-w-md mx-auto">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onGetSuggestion}
                  disabled={isSuggesting}
                  className="text-xs"
                >
                  {isSuggesting ? "Generating..." : "Let Glioth suggest a response"}
                </Button>
              </div>
            )}
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Message input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <form onSubmit={handleSendMessage}>
          <div className="flex items-end">
            <div className="flex-1 relative">
              <textarea 
                ref={textareaRef}
                className="block w-full border border-gray-300 rounded-lg resize-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm min-h-[2.5rem] max-h-[10rem] py-2 px-3"
                placeholder="Type your message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
              />
              <div className="absolute right-2 bottom-2 flex space-x-1">
                <Button variant="ghost" size="icon" className="h-6 w-6 text-gray-400 hover:text-gray-500">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-gray-400 hover:text-gray-500">
                  <Smile className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button 
              type="submit" 
              className="ml-3" 
              size="sm"
              disabled={isSending || messageInput.trim() === ""}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </form>
        <div className="mt-2 flex items-center text-xs text-gray-500">
          <span className={`channel-badge ${conversation.channelType}`}>
            {conversation.channelType.charAt(0).toUpperCase() + conversation.channelType.slice(1)}
          </span>
          <span className="ml-2">Replying via {conversation.channelType.charAt(0).toUpperCase() + conversation.channelType.slice(1)} • Glioth AI can suggest responses</span>
        </div>
      </div>
    </>
  );
}
