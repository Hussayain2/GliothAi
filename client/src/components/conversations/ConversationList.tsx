import { Conversation } from "@shared/schema";
import { format, isToday, isYesterday } from "date-fns";

interface ConversationListProps {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  onSelectConversation: (conversation: Conversation) => void;
}

export default function ConversationList({ 
  conversations, 
  activeConversation, 
  onSelectConversation 
}: ConversationListProps) {
  
  if (conversations.length === 0) {
    return (
      <div className="p-6 text-center text-white/40 font-light">
        No conversations found.
      </div>
    );
  }
  
  const formatTimestamp = (timestamp: Date | null) => {
    if (!timestamp) return "";
    
    const date = new Date(timestamp);
    if (isToday(date)) {
      return format(date, "h:mm a");
    } else if (isYesterday(date)) {
      return "Yesterday";
    } else {
      return format(date, "MMM d");
    }
  };
  
  const getChannelBadge = (channelType: string) => {
    switch (channelType) {
      case "email":
        return <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-light bg-zinc-900 text-white/50 border border-white/5">Email</span>;
      case "sms":
        return <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-light bg-zinc-900 text-white/50 border border-white/5">SMS</span>;
      case "whatsapp":
        return <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-light bg-zinc-900 text-white/50 border border-white/5">WhatsApp</span>;
      case "internal":
        return <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-light bg-zinc-900 text-white/50 border border-white/5">Internal</span>;
      default:
        return null;
    }
  };

  return (
    <div className="divide-y divide-white/5">
      {conversations.map((conversation) => (
        <div 
          key={conversation.id}
          className={`p-3 cursor-pointer transition-colors duration-150 ${
            activeConversation?.id === conversation.id 
              ? 'bg-zinc-900' 
              : 'hover:bg-zinc-950'
          }`}
          onClick={() => onSelectConversation(conversation)}
        >
          <div className="flex justify-between items-start mb-1">
            <div className="font-light text-white/90">{conversation.contactName}</div>
            <div className="text-xs text-white/40 font-light">
              {formatTimestamp(conversation.lastMessageTime)}
            </div>
          </div>
          <div className="text-sm text-white/60 font-light truncate">
            {conversation.lastMessage}
          </div>
          <div className="mt-1.5 flex items-center">
            {getChannelBadge(conversation.channelType)}
          </div>
        </div>
      ))}
    </div>
  );
}
