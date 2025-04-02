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
      "py-6 px-4 md:px-8 lg:px-16 xl:px-32 flex items-start gap-4",
      isUserMessage ? "" : "bg-muted/30",
    )}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
        isUserMessage ? "bg-primary/10 text-primary" : "bg-primary/20 text-primary"
      )}>
        {isUserMessage ? 
          <User className="w-4 h-4" /> : 
          <Bot className="w-4 h-4" />
        }
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="font-medium mb-1">
          {isUserMessage ? "You" : "Glioth"}
        </div>
        <div className="whitespace-pre-wrap break-words leading-relaxed text-foreground/90">
          {message.content}
        </div>
      </div>
    </div>
  );
}

// Typing indicator component
function TypingIndicator() {
  return (
    <div className="py-6 px-4 md:px-8 lg:px-16 xl:px-32 flex items-start gap-4 bg-muted/30">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
        <Bot className="w-4 h-4" />
      </div>
      
      <div className="flex items-center">
        <div className="flex space-x-1 items-center">
          <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0s" }}></div>
          <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0.1s" }}></div>
          <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        </div>
        <span className="ml-2 text-sm text-muted-foreground">Glioth is thinking...</span>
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
    <div className="mt-2 px-4 md:px-8 lg:px-16 xl:px-32 ml-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => onSelect(option)}
            className="justify-start h-auto py-3 px-4 text-sm hover:bg-primary/10 border-primary/20 text-left"
          >
            <Sparkles className="h-4 w-4 mr-2 text-primary" />
            <span className="truncate">{option.text}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}

// Suggested actions component
function SuggestedActions() {
  const actions = [
    { icon: <MessageSquare className="h-4 w-4" />, text: "Start a new conversation with Lucy" },
    { icon: <Calendar className="h-4 w-4" />, text: "Book appointment for Lucy at 4pm" },
    { icon: <FileText className="h-4 w-4" />, text: "Create invoice for $99" },
  ];
  
  return (
    <div className="px-4 md:px-8 lg:px-16 xl:px-32 mb-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 mt-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Suggested actions</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {actions.map((action, index) => (
            <Button 
              key={index} 
              variant="outline" 
              className="h-auto py-4 justify-start text-left"
            >
              <div className="mr-3 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                {action.icon}
              </div>
              <span className="text-sm">{action.text}</span>
            </Button>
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
      <div className="mb-6 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        <Bot className="h-8 w-8" />
      </div>
      <h2 className="text-2xl font-semibold mb-2">How can I help you today?</h2>
      <p className="text-muted-foreground max-w-md mb-8">
        I can help you manage appointments, create forms, send invoices, and handle all your communications in one place.
      </p>
      <SuggestedActions />
    </div>
  );
}

// New conversation button component
function NewConversationButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="absolute top-4 right-4 flex items-center gap-1 bg-background/80 backdrop-blur-sm z-10"
      onClick={onClick}
    >
      <Plus className="w-4 h-4" />
      New chat
    </Button>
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
      <div className="p-4 border-t border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto relative">
          <form onSubmit={handleSubmit} className="relative">
            <Textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Glioth..."
              className="min-h-[60px] max-h-[150px] pr-14 resize-none py-3 bg-background border-primary/20 focus-visible:ring-primary/30"
            />
            
            <div className="absolute right-3 bottom-3 flex">
              {inputValue.trim() === "" ? (
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  disabled={isPending}
                  onClick={clearConversation}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <RefreshCw className="h-5 w-5" />
                </Button>
              ) : (
                <Button 
                  type="submit" 
                  size="icon"
                  disabled={isPending}
                  className="rounded-full bg-primary hover:bg-primary/90"
                >
                  <ArrowUp className="h-5 w-5" />
                </Button>
              )}
            </div>
          </form>
          <p className="text-xs text-center mt-2 text-muted-foreground">
            Glioth can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
    </div>
  );
}