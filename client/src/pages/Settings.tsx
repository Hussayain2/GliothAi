import { useState } from "react";
import { Link } from "wouter";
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
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-light text-white">Settings</h2>
        </div>
        
        {/* Modern tabbed navigation - similar to FormTabs */}
        <div className="border-b border-white/5">
          <nav className="flex px-4" aria-label="Tabs">
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'account' 
                  ? 'text-white border-b border-white' 
                  : 'text-white/60 hover:text-white/80'
              }`}
              onClick={() => setActiveTab('account')}
            >
              Account
            </button>
            
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'conversations' 
                  ? 'text-white border-b border-white' 
                  : 'text-white/60 hover:text-white/80'
              }`}
              onClick={() => setActiveTab('conversations')}
            >
              Conversations
            </button>
            
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'forms' 
                  ? 'text-white border-b border-white' 
                  : 'text-white/60 hover:text-white/80'
              }`}
              onClick={() => setActiveTab('forms')}
            >
              Forms
            </button>
            
            <button 
              className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
                activeTab === 'tasks' 
                  ? 'text-white border-b border-white' 
                  : 'text-white/60 hover:text-white/80'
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
              <div className="space-y-4 border-b border-white/5 pb-8">
                <h3 className="text-base font-light text-white">Profile</h3>
                <p className="text-sm text-white/60 font-light">
                  Manage your account settings
                </p>
                
                <div className="space-y-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-sm font-light text-white/80" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      placeholder="email@example.com"
                      defaultValue="johnsmith@example.com"
                      className="w-full max-w-md px-3 py-2 bg-zinc-900 border border-white/5 rounded-md text-white/80 placeholder-white/40 focus:outline-none focus:border-white/10 transition-all duration-200 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-light text-white/80" htmlFor="password">
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      defaultValue="password"
                      className="w-full max-w-md px-3 py-2 bg-zinc-900 border border-white/5 rounded-md text-white/80 placeholder-white/40 focus:outline-none focus:border-white/10 transition-all duration-200 text-sm"
                    />
                  </div>
                  
                  <div className="pt-2 flex gap-2">
                    <button className="py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Save Changes
                    </button>
                    <button className="py-1.5 px-3 bg-transparent text-white/60 hover:text-white/80 transition-colors duration-200 rounded-md text-xs border border-white/5">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-base font-light text-white">Session</h3>
                <p className="text-sm text-white/60 font-light">
                  Manage your active session
                </p>
                
                <div className="flex items-center justify-between py-4 max-w-md">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-white/40" />
                    <span className="text-sm text-white/70">Last login: April 2, 2025</span>
                  </div>
                  <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Conversation Integrations */}
          {activeTab === 'conversations' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-light text-white">Email Integration</h3>
                <p className="text-sm text-white/60 font-light mb-4">
                  Sync your email accounts to manage all communications
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Email Inboxes</span>
                    </div>
                    <Link to="/conversations?channel=email">
                      <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                        Manage
                      </button>
                    </Link>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">WhatsApp</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Messenger</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Form Integrations */}
          {activeTab === 'forms' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-light text-white">Payment Integrations</h3>
                <p className="text-sm text-white/60 font-light mb-4">
                  Connect payment processors for invoices and forms
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Stripe</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Square</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Clover</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Task Integrations */}
          {activeTab === 'tasks' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-light text-white">Calendar & Meeting Tools</h3>
                <p className="text-sm text-white/60 font-light mb-4">
                  Sync with external calendars and communication tools
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Google Calendar</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Zoom</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Google Meet</span>
                    </div>
                    <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                      Connect
                    </button>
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