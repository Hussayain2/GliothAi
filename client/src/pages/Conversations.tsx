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
      <div className="h-full flex flex-col bg-background text-foreground">
        <div className="p-4 border-b border-border/30 flex justify-between items-center">
          <h2 className="text-lg font-medium text-foreground">Conversations</h2>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1.5"
            >
              <Filter className="h-4 w-4 opacity-70" />
              Filter
            </Button>
            <Button variant="secondary" className="flex items-center gap-1.5">
              <Plus className="h-4 w-4" />
              New Message
            </Button>
          </div>
        </div>
        
        <div className="flex-1 flex overflow-hidden">
          {/* Conversations list */}
          <div className="w-1/3 border-r border-border/30 overflow-y-auto">
            {/* Search */}
            <div className="p-3 border-b border-border/20">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-muted-foreground" />
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-10 pr-3 py-2 bg-background border border-border/50 rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/30 transition-all duration-200" 
                  placeholder="Search conversations..." 
                />
              </div>
            </div>
            
            {/* Channels */}
            <div className="p-3 border-b border-border/20 bg-muted/30">
              <div className="text-xs font-medium text-muted-foreground mb-2">Channels</div>
              <div className="flex overflow-x-auto space-x-2 py-1">
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-200 ${activeChannel === 'all' ? 'bg-accent text-accent-foreground' : 'bg-muted/50 text-foreground'}`}
                  onClick={() => setActiveChannel('all')}
                >
                  All Messages
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-200 ${activeChannel === 'email' ? 'bg-accent text-accent-foreground' : 'bg-muted/50 text-foreground'}`}
                  onClick={() => setActiveChannel('email')}
                >
                  Email
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-200 ${activeChannel === 'sms' ? 'bg-accent text-accent-foreground' : 'bg-muted/50 text-foreground'}`}
                  onClick={() => setActiveChannel('sms')}
                >
                  SMS
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-200 ${activeChannel === 'whatsapp' ? 'bg-accent text-accent-foreground' : 'bg-muted/50 text-foreground'}`}
                  onClick={() => setActiveChannel('whatsapp')}
                >
                  WhatsApp
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-200 ${activeChannel === 'internal' ? 'bg-accent text-accent-foreground' : 'bg-muted/50 text-foreground'}`}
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
              <div className="flex-1 flex items-center justify-center bg-background">
                <div className="text-center p-6">
                  <div className="bg-muted/40 p-4 rounded-full inline-flex items-center justify-center mb-4">
                    <MessageSquare className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground">No conversation selected</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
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
