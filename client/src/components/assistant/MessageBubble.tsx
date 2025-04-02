import { MessageType } from "@/hooks/useAssistant";
import { format } from "date-fns";

interface MessageBubbleProps {
  message: MessageType;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUserMessage = message.sender === "user";
  
  return (
    <div 
      className={`message-bubble p-4 mb-4 rounded-lg max-w-[80%] ${
        isUserMessage 
          ? 'bg-primary-600 text-white ml-auto' 
          : 'bg-gray-100 text-gray-800'
      }`}
    >
      <div className="whitespace-pre-wrap">{message.content}</div>
      <div className={`mt-1 text-xs ${isUserMessage ? 'text-primary-100' : 'text-gray-500'}`}>
        {format(new Date(message.timestamp), 'h:mm a')}
      </div>
    </div>
  );
}
