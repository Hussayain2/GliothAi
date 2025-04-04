import { useState, useRef, useEffect } from "react";
import { useAssistant, MessageType, FollowUpOption } from "@/hooks/useAssistant";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowUp, 
  RefreshCw, 
  Plus, 
  User, 
  Bot,
  Sparkles, 
  FileText, 
  Calendar,
  MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

// Message bubble component
function MessageBubble({ message }: { message: MessageType }) {
  const isUserMessage = message.sender === "user";
  
  return (
    <div className={cn(
      "py-5 px-4 md:px-8 lg:px-16 xl:px-32 flex items-start message-bubble",
      isUserMessage ? "bg-zinc-950 border-b border-white/5" : "bg-black border-b border-white/5",
    )}>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-white/40 mb-1.5 font-light">
          {isUserMessage ? "You" : "Assistant"}
        </div>
        <div className="whitespace-pre-wrap break-words leading-relaxed text-white/90 text-sm font-light">
          {message.content}
        </div>
      </div>
    </div>
  );
}

// Typing indicator component
function TypingIndicator() {
  return (
    <div className="py-5 px-4 md:px-8 lg:px-16 xl:px-32 flex items-start bg-black border-b border-white/5">
      <div className="flex-1 min-w-0">
        <div className="text-xs text-white/40 mb-1.5 font-light">
          Assistant
        </div>
        <div className="flex space-x-1 items-center">
          <div className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50"></div>
          <div className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50"></div>
          <div className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50"></div>
        </div>
      </div>
    </div>
  );
}

// Follow-up options component
function FollowUpOptions({ 
  options, 
  onSelect 
}: { 
  options: FollowUpOption[]; 
  onSelect: (option: FollowUpOption) => void 
}) {
  if (options.length === 0) return null;
  
  return (
    <div className="mt-2 px-4 md:px-8 lg:px-16 xl:px-32">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(option)}
            className="flex items-center justify-start bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md py-2 px-3 text-sm text-white/80"
          >
            <Sparkles className="h-3 w-3 mr-2 text-white/40" />
            <span className="truncate font-light">{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Suggested actions component
function SuggestedActions() {
  const actions = [
    { icon: <MessageSquare className="h-3.5 w-3.5" />, text: "Start a new conversation with Lucy" },
    { icon: <Calendar className="h-3.5 w-3.5" />, text: "Book appointment for Lucy at 4pm" },
    { icon: <FileText className="h-3.5 w-3.5" />, text: "Create invoice for $99" },
  ];
  
  return (
    <div className="px-4 md:px-8 lg:px-16 xl:px-32 mb-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 mt-4 flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-white/40" />
          <span className="text-xs text-white/40 font-light">Suggested actions</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {actions.map((action, index) => (
            <button 
              key={index}
              className="flex items-center bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md h-auto py-2.5 px-3 text-left"
            >
              <div className="mr-2.5 text-white/40">
                {action.icon}
              </div>
              <span className="text-xs text-white/80 font-light">{action.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Empty state component
function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 h-12 w-12 flex items-center justify-center bg-zinc-900 rounded-full border border-white/5">
        <Sparkles className="h-6 w-6 text-white/60" />
      </div>
      <h2 className="text-xl font-light text-white mb-3">How can I help you today?</h2>
      <p className="text-white/60 max-w-md mb-8 text-sm font-light">
        I can help you manage appointments, create forms, send invoices, and handle all your communications in one place.
      </p>
      <SuggestedActions />
    </div>
  );
}

// New conversation button component
function NewConversationButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="absolute top-4 right-4 flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md z-10 text-white/60 hover:text-white/80 text-xs"
      onClick={onClick}
    >
      <Plus className="w-3.5 h-3.5" />
      New chat
    </button>
  );
}

export default function AIAssistant() {
  const {
    messages,
    isTyping,
    followUpOptions,
    sendMessage,
    handleFollowUp,
    clearConversation,
    isPending
  } = useAssistant();
  
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const isEmpty = messages.length === 0 && !isTyping;
  
  // Scroll to bottom of messages when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);
  
  // Focus input field when component mounts
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === "" || isPending) return;
    
    sendMessage(inputValue);
    setInputValue("");
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  
  return (
    <div className="h-full flex flex-col relative">
      <NewConversationButton onClick={clearConversation} />
      
      {/* Messages container */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          <EmptyState />
        ) : (
          <div className="pb-4">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            
            {isTyping && <TypingIndicator />}
            
            <FollowUpOptions options={followUpOptions} onSelect={handleFollowUp} />
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      
      {/* Input area */}
      <div className="p-4 sm:p-6 border-t border-white/5 bg-zinc-950 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto relative">
          <form onSubmit={handleSubmit} className="relative">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Assistant..."
              className="w-full bg-zinc-900 border border-white/5 focus:border-white/10 rounded-md resize-none py-3 px-3 pr-10 text-white/80 text-sm min-h-[56px] max-h-[150px] focus:outline-none placeholder:text-white/40"
            />
            
            <div className="absolute right-2 bottom-2.5 flex">
              {inputValue.trim() === "" ? (
                <button
                  type="button"
                  disabled={isPending}
                  onClick={clearConversation}
                  className="p-1.5 text-white/40 hover:text-white/80 transition-colors rounded-md hover:bg-white/5"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              ) : (
                <button 
                  type="submit" 
                  disabled={isPending}
                  className="p-1.5 bg-white text-black rounded-md hover:bg-white/90 transition-colors disabled:opacity-50"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              )}
            </div>
          </form>
          <p className="text-xs text-center mt-3 text-white/40 font-light">
            Assistant can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
    </div>
  );
}