import { useState, useRef, useEffect } from "react";
import { useAssistant, MessageType, FollowUpOption } from "@/hooks/useAssistant";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp, RefreshCw, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

// Message bubble component
function MessageBubble({ message }: { message: MessageType }) {
  const isUserMessage = message.sender === "user";
  
  return (
    <div 
      className={cn(
        "message-bubble p-4 mb-4 rounded-lg max-w-[80%]",
        isUserMessage 
          ? "bg-primary text-primary-foreground ml-auto" 
          : "bg-muted text-foreground"
      )}
    >
      <div className="whitespace-pre-wrap">{message.content}</div>
      <div className={cn(
        "mt-1 text-xs",
        isUserMessage 
          ? "text-primary-foreground/70" 
          : "text-muted-foreground"
      )}>
        {format(new Date(message.timestamp), "h:mm a")}
      </div>
    </div>
  );
}

// Typing indicator component
function TypingIndicator() {
  return (
    <div className="p-4 mb-4 rounded-lg bg-muted max-w-[80%] flex items-center">
      <div className="flex space-x-1">
        <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0s" }}></div>
        <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0.1s" }}></div>
        <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
      </div>
      <span className="ml-2 text-sm text-muted-foreground">Glioth is thinking...</span>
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
  return options.length > 0 ? (
    <div className="flex flex-wrap gap-2 mb-4">
      {options.map((option, index) => (
        <Button
          key={index}
          variant="secondary"
          size="sm"
          onClick={() => onSelect(option)}
          className="text-sm"
        >
          {option.text}
        </Button>
      ))}
    </div>
  ) : null;
}

// New conversation button component
function NewConversationButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="absolute top-4 right-4 flex items-center gap-1"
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
      <div className="flex-1 overflow-y-auto px-4 py-4 md:px-8 lg:px-16 xl:px-32">
        <div className="max-w-3xl mx-auto">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {isTyping && <TypingIndicator />}
          
          <FollowUpOptions options={followUpOptions} onSelect={handleFollowUp} />
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Input area */}
      <div className="p-4 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <Textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Glioth..."
              className="min-h-[60px] max-h-[150px] pr-14 resize-none py-3"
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
        </div>
      </div>
    </div>
  );
}