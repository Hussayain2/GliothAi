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
  Send,
  AlertCircle,
  CheckCircle2,
  ArrowDownCircle
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Component to properly display email content
interface EmailMessageContentProps {
  content: string | null | undefined;
}

function EmailMessageContent({ content }: EmailMessageContentProps) {
  // Handle null/undefined content
  if (!content) {
    return <div className="text-sm text-white/50 font-light italic">No content available</div>;
  }
  
  // Check if this looks like an email (has Subject: prefix)
  const isEmail = content.startsWith('Subject:');
  
  if (!isEmail) {
    return <div className="text-sm whitespace-pre-wrap font-light">{content}</div>;
  }
  
  // Parse email content
  const lines = content.split('\n');
  const subjectLine = lines[0];
  const subject = subjectLine.replace('Subject: ', '');
  
  // Find where the body starts (after the first empty line after subject)
  let bodyStartIndex = 1;
  while (bodyStartIndex < lines.length && lines[bodyStartIndex].trim() === '') {
    bodyStartIndex++;
  }
  
  const bodyLines = lines.slice(bodyStartIndex);
  const body = bodyLines.join('\n');
  
  // Simple HTML tag detection and cleanup
  const hasHtmlTags = /<[^>]+>/.test(body);
  
  let displayBody = body;
  if (hasHtmlTags) {
    // Remove HTML tags for plain text display, but preserve structure
    displayBody = body
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<p[^>]*>/gi, '')
      .replace(/<\/div>/gi, '\n')
      .replace(/<div[^>]*>/gi, '')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .trim();
  }
  
  return (
    <div className="space-y-2">
      <div className="border-b border-white/10 pb-2">
        <div className="text-xs text-white/50 font-light mb-1">Subject</div>
        <div className="text-sm font-medium text-white/90">{subject}</div>
      </div>
      <div className="text-sm whitespace-pre-wrap font-light leading-relaxed">
        {displayBody}
      </div>
    </div>
  );
}

interface ConversationDetailProps {
  conversation: Conversation;
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (content: string) => void;
  isSending: boolean;
  isExternalSending?: boolean;
  externalSendError?: Error | null;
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
  isExternalSending,
  externalSendError,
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
  const formatMessageTime = (timestamp: Date | string | null | undefined) => {
    if (!timestamp) return "Unknown time";
    
    try {
      const date = new Date(timestamp);
      if (isNaN(date.getTime())) {
        return "Invalid time";
      }
      return format(date, "h:mm a");
    } catch (error) {
      console.warn("Error formatting message time:", error, timestamp);
      return "Invalid time";
    }
  };

  return (
    <>
      {/* Conversation header */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center font-light text-white/80 text-lg">
            {conversation.contactInitials}
          </div>
          <div className="ml-3">
            <div className="font-light text-white">{conversation.contactName}</div>
            <div className="text-xs text-white/40 flex items-center font-light">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400/80 mr-1.5"></span>
              Online • via {conversation.channelType.charAt(0).toUpperCase() + conversation.channelType.slice(1)}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button className="p-1.5 rounded-md text-white/40 hover:text-white/70 hover:bg-zinc-900 transition-colors">
            <Phone className="h-4 w-4" />
          </button>
          <button className="p-1.5 rounded-md text-white/40 hover:text-white/70 hover:bg-zinc-900 transition-colors">
            <Video className="h-4 w-4" />
          </button>
          <button className="p-1.5 rounded-md text-white/40 hover:text-white/70 hover:bg-zinc-900 transition-colors">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-black">
        <div className="mb-4 text-xs text-center text-white/40 font-light">Today</div>
        
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-start">
                <Skeleton className="h-8 w-8 rounded-full mr-2 bg-zinc-800" />
                <div className="space-y-2">
                  <Skeleton className="h-20 w-64 rounded-lg bg-zinc-800" />
                  <Skeleton className="h-3 w-16 bg-zinc-800" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex items-start ${message.sender === 'user' ? 'justify-end' : ''}`}>
                {message.sender !== 'user' && (
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center font-light text-white/80 text-sm mr-2">
                    {conversation.contactInitials}
                  </div>
                )}
                
                <div className={`p-3 rounded-lg max-w-[80%] ${
                  message.sender === 'user' 
                    ? 'bg-zinc-900 border border-white/5 text-white/90' 
                    : 'bg-zinc-800 border border-white/5 text-white/90'
                }`}>
                  <EmailMessageContent content={message.content} />
                  <div className="mt-1 text-xs text-white/40 font-light">
                    {formatMessageTime(message.timestamp)}
                  </div>
                </div>
                
                {message.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center font-light text-white/80 text-sm ml-2">
                    {currentUser?.avatarInitials}
                  </div>
                )}
              </div>
            ))}
            
            {messages.length > 0 && messages[messages.length - 1].sender === 'contact' && (
              <div className="bg-zinc-900 border border-white/5 rounded-lg p-2 text-xs text-center max-w-md mx-auto">
                <button 
                  onClick={onGetSuggestion}
                  disabled={isSuggesting}
                  className="text-xs text-white/60 hover:text-white/80 px-2 py-1 transition-colors"
                >
                  {isSuggesting ? "Generating..." : "Let Assistant suggest a response"}
                </button>
              </div>
            )}
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Message input */}
      <div className="p-4 border-t border-white/5 bg-zinc-950">
        {externalSendError && (
          <Alert className="mb-3 bg-red-900/20 border-red-800 text-red-300">
            <AlertCircle className="h-4 w-4 mr-2" />
            <AlertDescription>
              Failed to send message: {externalSendError.message || "Unknown error"}
            </AlertDescription>
          </Alert>
        )}
        
        {isExternalSending && (
          <Alert className="mb-3 bg-yellow-900/20 border-yellow-800 text-yellow-300">
            <ArrowDownCircle className="h-4 w-4 mr-2 animate-pulse" />
            <AlertDescription>
              Sending message to {conversation.channelType}...
            </AlertDescription>
          </Alert>
        )}
        
        <form onSubmit={handleSendMessage}>
          <div className="flex items-end">
            <div className="flex-1 relative">
              <textarea 
                ref={textareaRef}
                className="block w-full bg-zinc-900 border border-white/5 rounded-md resize-none focus:border-white/10 text-white/80 text-sm min-h-[2.5rem] max-h-[10rem] py-2 px-3 placeholder:text-white/40 focus:outline-none"
                placeholder="Type your message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
              />
              <div className="absolute right-2 bottom-2 flex space-x-1">
                <button type="button" className="p-1 text-white/40 hover:text-white/70 transition-colors rounded">
                  <Paperclip className="h-4 w-4" />
                </button>
                <button type="button" className="p-1 text-white/40 hover:text-white/70 transition-colors rounded">
                  <Smile className="h-4 w-4" />
                </button>
              </div>
            </div>
            <button 
              type="submit" 
              className="ml-3 p-1.5 rounded-md bg-zinc-900 border border-white/5 text-white/70 hover:text-white hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:hover:bg-zinc-900 disabled:hover:text-white/70" 
              disabled={isSending || isExternalSending || messageInput.trim() === ""}
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
        <div className="mt-2 flex items-center text-xs text-white/40 font-light">
          <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-white/5 text-white/60 mr-2">
            {conversation.channelType.charAt(0).toUpperCase() + conversation.channelType.slice(1)}
          </span>
          <span>
            {['whatsapp', 'messenger', 'email'].includes(conversation.channelType) 
              ? `Messages sent directly to ${conversation.channelType}` 
              : `Replying via ${conversation.channelType.charAt(0).toUpperCase() + conversation.channelType.slice(1)}`
            } • AI can suggest responses
          </span>
        </div>
      </div>
    </>
  );
}
