import { useState, useRef, useEffect } from "react";
import { useAssistant } from "@/hooks/useAssistant";
import MessageBubble from "./MessageBubble";
import { Button } from "@/components/ui/button";
import { 
  Send, 
  RefreshCw 
} from "lucide-react";

export default function AssistantChat() {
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
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Scroll to bottom of messages when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);
  
  // Focus input field when component mounts
  useEffect(() => {
    inputRef.current?.focus();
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
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex-1 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Glioth AI Assistant</h2>
          <p className="text-sm text-gray-500">Ask me to handle tasks, manage communications, or create documents for you.</p>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={clearConversation}
          title="Clear conversation"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
        {messages.map((message) => (
          <MessageBubble 
            key={message.id} 
            message={message} 
          />
        ))}
        
        {followUpOptions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {followUpOptions.map((option, index) => (
              <button
                key={index}
                className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-full transition"
                onClick={() => handleFollowUp(option)}
              >
                {option.text}
              </button>
            ))}
          </div>
        )}
        
        {isTyping && (
          <div className="flex items-center p-4 mb-4 bg-gray-100 rounded-lg max-w-[80%]">
            <div className="mr-2 text-gray-600">Glioth is typing</div>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-white">
        <form onSubmit={handleSubmit} className="flex items-center">
          <input
            ref={inputRef}
            type="text"
            className="flex-1 border-gray-300 rounded-l-lg focus:ring-primary-500 focus:border-primary-500"
            placeholder="Type your request..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isPending}
          />
          <Button 
            type="submit" 
            className="rounded-l-none" 
            disabled={isPending || inputValue.trim() === ""}
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
        <div className="mt-2 text-xs text-gray-500">
          Try saying: "Create a task to book Lucy in for 4pm" or "Send Lucy an invoice for $99"
        </div>
      </div>
    </div>
  );
}
