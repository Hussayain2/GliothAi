import { useState } from "react";
import ConversationList from "../components/conversations/ConversationList";
import ConversationDetail from "../components/conversations/ConversationDetail";
import { Conversation } from "@shared/schema";
import { useConversations } from "@/hooks/useConversations";
import { 
  Filter, 
  Plus,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Conversations() {
  const {
    conversations,
    messages,
    activeConversation,
    activeChannel,
    isLoadingConversations,
    isLoadingMessages,
    selectConversation,
    setActiveChannel,
    sendMessage,
    isSendingMessage,
    suggestedReply,
    getSuggestedReply,
    isSuggestingReply
  } = useConversations();

  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-light text-white">Conversations</h2>
          <div className="flex space-x-2">
            <button 
              className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-white/60 hover:text-white/80 transition-colors duration-200 rounded-md text-xs"
            >
              <Filter className="h-3.5 w-3.5" />
              Filter
            </button>
            <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
              <Plus className="h-3.5 w-3.5" />
              New Message
            </button>
          </div>
        </div>
        
        <div className="flex-1 flex overflow-hidden">
          {/* Conversations list */}
          <div className="w-1/3 border-r border-white/5 overflow-y-auto bg-zinc-950">
            {/* Search */}
            <div className="p-3 border-b border-white/5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-3.5 w-3.5 text-white/40" />
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-9 pr-3 py-2 bg-zinc-900 border border-white/5 rounded-md text-white/80 placeholder-white/40 focus:outline-none focus:border-white/10 transition-all duration-200 text-sm" 
                  placeholder="Search conversations..." 
                />
              </div>
            </div>
            
            {/* Channels */}
            <div className="p-3 border-b border-white/5">
              <div className="text-xs text-white/40 font-light mb-2">Channels</div>
              <div className="flex overflow-x-auto space-x-2 py-1">
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors duration-200 ${activeChannel === 'all' ? 'bg-white/10 text-white' : 'bg-zinc-900 text-white/60 hover:bg-zinc-800 hover:text-white/80'}`}
                  onClick={() => setActiveChannel('all')}
                >
                  All Messages
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors duration-200 ${activeChannel === 'email' ? 'bg-white/10 text-white' : 'bg-zinc-900 text-white/60 hover:bg-zinc-800 hover:text-white/80'}`}
                  onClick={() => setActiveChannel('email')}
                >
                  Email
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors duration-200 ${activeChannel === 'sms' ? 'bg-white/10 text-white' : 'bg-zinc-900 text-white/60 hover:bg-zinc-800 hover:text-white/80'}`}
                  onClick={() => setActiveChannel('sms')}
                >
                  SMS
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors duration-200 ${activeChannel === 'whatsapp' ? 'bg-white/10 text-white' : 'bg-zinc-900 text-white/60 hover:bg-zinc-800 hover:text-white/80'}`}
                  onClick={() => setActiveChannel('whatsapp')}
                >
                  WhatsApp
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors duration-200 ${activeChannel === 'internal' ? 'bg-white/10 text-white' : 'bg-zinc-900 text-white/60 hover:bg-zinc-800 hover:text-white/80'}`}
                  onClick={() => setActiveChannel('internal')}
                >
                  Internal
                </button>
              </div>
            </div>
            
            {/* Conversation list */}
            {isLoadingConversations ? (
              <div className="p-3 space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="space-y-1 flex-1">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ConversationList 
                conversations={conversations || []} 
                activeConversation={activeConversation}
                onSelectConversation={selectConversation}
              />
            )}
          </div>
          
          {/* Conversation detail */}
          <div className="w-2/3 flex flex-col overflow-hidden">
            {activeConversation ? (
              <ConversationDetail 
                conversation={activeConversation}
                messages={messages || []}
                isLoading={isLoadingMessages}
                onSendMessage={sendMessage}
                isSending={isSendingMessage}
                suggestedReply={suggestedReply}
                onGetSuggestion={getSuggestedReply}
                isSuggesting={isSuggestingReply}
              />
            ) : (
              <div className="flex-1 flex items-center justify-center bg-black">
                <div className="text-center p-6">
                  <div className="bg-zinc-900 border border-white/5 p-4 rounded-full inline-flex items-center justify-center mb-4">
                    <MessageSquare className="h-6 w-6 text-white/40" />
                  </div>
                  <h3 className="text-lg font-light text-white mb-1">No conversation selected</h3>
                  <p className="text-sm text-white/60 font-light">
                    Select a conversation from the list or create a new one.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Import without destructuring to avoid circular dependency
import { MessageSquare } from "lucide-react";
