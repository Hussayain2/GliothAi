import { useState } from "react";
import { 
  Mail, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Lock, 
  LogOut, 
  CreditCard,
  Video,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<'account' | 'conversations' | 'forms' | 'tasks'>('account');
  
  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-background text-foreground">
        <div className="p-4 border-b border-border/30 flex justify-between items-center">
          <h2 className="text-lg font-medium text-foreground">Settings</h2>
        </div>
        
        {/* Modern tabbed navigation - similar to FormTabs */}
        <div className="border-b border-border/30">
          <nav className="flex px-4" aria-label="Tabs">
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'account' 
                  ? 'text-primary border-b border-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('account')}
            >
              Account
            </button>
            
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'conversations' 
                  ? 'text-primary border-b border-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('conversations')}
            >
              Conversations
            </button>
            
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'forms' 
                  ? 'text-primary border-b border-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('forms')}
            >
              Forms
            </button>
            
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'tasks' 
                  ? 'text-primary border-b border-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('tasks')}
            >
              Tasks
            </button>
          </nav>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {/* Account Settings */}
          {activeTab === 'account' && (
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="space-y-4 border-b border-border/40 pb-8">
                <h3 className="text-base font-medium text-foreground">Profile</h3>
                <p className="text-sm text-muted-foreground">
                  Manage your account settings
                </p>
                
                <div className="space-y-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="email">
                      Email
                    </label>
                    <Input
                      id="email"
                      placeholder="email@example.com"
                      defaultValue="johnsmith@example.com"
                      className="max-w-md"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="password">
                      Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      defaultValue="password"
                      className="max-w-md"
                    />
                  </div>
                  
                  <div className="pt-2 flex gap-2">
                    <Button variant="secondary">Save Changes</Button>
                    <Button variant="outline">Cancel</Button>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">Session</h3>
                <p className="text-sm text-muted-foreground">
                  Manage your active session
                </p>
                
                <div className="flex items-center justify-between py-4 max-w-md">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 opacity-70" />
                    <span className="text-sm text-muted-foreground">Last login: April 2, 2025</span>
                  </div>
                  <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          {/* Conversation Integrations */}
          {activeTab === 'conversations' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">Email Integration</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Sync your email accounts to manage all communications
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Email Inboxes</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 opacity-70" />
                      <span className="text-sm">WhatsApp</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Messenger</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Form Integrations */}
          {activeTab === 'forms' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">Payment Integrations</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect payment processors for invoices and forms
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Stripe</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Square</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Clover</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Task Integrations */}
          {activeTab === 'tasks' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">Calendar & Meeting Tools</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Sync with external calendars and communication tools
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Google Calendar</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Zoom</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 opacity-70" />
                      <span className="text-sm">Google Meet</span>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}