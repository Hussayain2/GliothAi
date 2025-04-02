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
      <div className="p-6 text-center text-gray-500">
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
        return <span className="channel-badge email">Email</span>;
      case "sms":
        return <span className="channel-badge sms">SMS</span>;
      case "whatsapp":
        return <span className="channel-badge whatsapp">WhatsApp</span>;
      case "internal":
        return <span className="channel-badge internal">Internal</span>;
      default:
        return null;
    }
  };

  return (
    <div className="divide-y divide-gray-200">
      {conversations.map((conversation) => (
        <div 
          key={conversation.id}
          className={`p-3 hover:bg-gray-50 cursor-pointer ${
            activeConversation?.id === conversation.id ? 'bg-primary-50' : ''
          }`}
          onClick={() => onSelectConversation(conversation)}
        >
          <div className="flex justify-between items-start mb-1">
            <div className="font-medium text-gray-900">{conversation.contactName}</div>
            <div className="text-xs text-gray-500">
              {formatTimestamp(conversation.lastMessageTime)}
            </div>
          </div>
          <div className="text-sm text-gray-500 truncate">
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
