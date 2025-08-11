import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Mail, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Lock, 
  LogOut, 
  CreditCard,
  Video,
  User,
  Facebook,
  Loader2,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Switch } from "@/components/ui/switch";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

// Define the schemas for our forms
const emailAccountSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  displayName: z.string().optional(),
  host: z.string().min(1, { message: "Host is required" }),
  port: z.coerce.number().int().positive({ message: "Port must be a positive number" }),
  username: z.string().min(1, { message: "Username is required" }),
  password: z.string().min(1, { message: "Password is required" }),
  useSSL: z.boolean().default(true),
});

const whatsappAccountSchema = z.object({
  phoneNumber: z.string().min(1, { message: "Phone number is required" }),
  displayName: z.string().optional(),
  accountSid: z.string().min(1, { message: "Account SID is required" }),
  apiKey: z.string().min(1, { message: "API Key is required" }),
});

const messengerAccountSchema = z.object({
  pageName: z.string().min(1, { message: "Page name is required" }),
  pageId: z.string().min(1, { message: "Page ID is required" }),
  displayName: z.string().optional(),
  accessToken: z.string().min(1, { message: "Access token is required" }),
});

type EmailAccountFormValues = z.infer<typeof emailAccountSchema>;
type WhatsappAccountFormValues = z.infer<typeof whatsappAccountSchema>;
type MessengerAccountFormValues = z.infer<typeof messengerAccountSchema>;

export default function Settings() {
  const [activeTab, setActiveTab] = useState<'account' | 'conversations' | 'forms' | 'tasks'>('account');
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // Dialog states
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [isWhatsappDialogOpen, setIsWhatsappDialogOpen] = useState(false);
  const [isMessengerDialogOpen, setIsMessengerDialogOpen] = useState(false);
  
  // Selected accounts for editing
  const [selectedEmailAccount, setSelectedEmailAccount] = useState<any>(null);
  const [selectedWhatsappAccount, setSelectedWhatsappAccount] = useState<any>(null);
  const [selectedMessengerAccount, setSelectedMessengerAccount] = useState<any>(null);
  
  // Email account form
  const emailForm = useForm<EmailAccountFormValues>({
    resolver: zodResolver(emailAccountSchema),
    defaultValues: {
      email: '',
      displayName: '',
      host: '',
      port: 993,
      username: '',
      password: '',
      useSSL: true,
    },
  });
  
  // WhatsApp account form
  const whatsappForm = useForm<WhatsappAccountFormValues>({
    resolver: zodResolver(whatsappAccountSchema),
    defaultValues: {
      phoneNumber: '',
      displayName: '',
      accountSid: '',
      apiKey: '',
    },
  });
  
  // Messenger account form
  const messengerForm = useForm<MessengerAccountFormValues>({
    resolver: zodResolver(messengerAccountSchema),
    defaultValues: {
      pageName: '',
      pageId: '',
      displayName: '',
      accessToken: '',
    },
  });
  
  // Email accounts query
  const { data: emailAccounts, isLoading: isLoadingEmailAccounts } = useQuery({
    queryKey: ['/api/email-accounts'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/email-accounts');
      if (!response.ok) {
        throw new Error('Failed to fetch email accounts');
      }
      return response.json();
    },
  });
  
  // WhatsApp accounts query
  const { data: whatsappAccounts, isLoading: isLoadingWhatsappAccounts } = useQuery({
    queryKey: ['/api/whatsapp-accounts'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/whatsapp-accounts');
      if (!response.ok) {
        throw new Error('Failed to fetch WhatsApp accounts');
      }
      return response.json();
    },
  });
  
  // Messenger accounts query
  const { data: messengerAccounts, isLoading: isLoadingMessengerAccounts } = useQuery({
    queryKey: ['/api/messenger-accounts'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/messenger-accounts');
      if (!response.ok) {
        throw new Error('Failed to fetch Messenger accounts');
      }
      return response.json();
    },
  });
  
  // Email account mutation
  const emailAccountMutation = useMutation({
    mutationFn: async (data: EmailAccountFormValues) => {
      if (selectedEmailAccount) {
        // Update existing account
        const response = await apiRequest('PATCH', `/api/email-accounts/${selectedEmailAccount.id}`, data);
        if (!response.ok) {
          throw new Error('Failed to update email account');
        }
        return response.json();
      } else {
        // Create new account
        const response = await apiRequest('POST', '/api/email-accounts', data);
        if (!response.ok) {
          throw new Error('Failed to create email account');
        }
        return response.json();
      }
    },
    onSuccess: async (newAccount) => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
      setIsEmailDialogOpen(false);
      setSelectedEmailAccount(null);
      emailForm.reset();
      
      // If this is a new account (not an update), automatically import conversations
      if (!selectedEmailAccount) {
        try {
          const response = await apiRequest('POST', `/api/email-accounts/${newAccount.id}/import`, { limit: 20 });
          if (response.ok) {
            const result = await response.json();
            queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
            toast({
              title: "Email account connected and conversations imported",
              description: `Successfully connected your email and imported ${result.count} conversations.`,
            });
          } else {
            toast({
              title: "Email account connected",
              description: "Your email account has been connected. You can manually import conversations from the settings.",
            });
          }
        } catch (error) {
          toast({
            title: "Email account connected",
            description: "Your email account has been connected. You can manually import conversations from the settings.",
          });
        }
      } else {
        toast({
          title: "Email account updated",
          description: "Your email account has been successfully updated.",
        });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  
  // WhatsApp account mutation
  const whatsappAccountMutation = useMutation({
    mutationFn: async (data: WhatsappAccountFormValues) => {
      if (selectedWhatsappAccount) {
        // Update existing account
        const response = await apiRequest('PATCH', `/api/whatsapp-accounts/${selectedWhatsappAccount.id}`, data);
        if (!response.ok) {
          throw new Error('Failed to update WhatsApp account');
        }
        return response.json();
      } else {
        // Create new account
        const response = await apiRequest('POST', '/api/whatsapp-accounts', data);
        if (!response.ok) {
          throw new Error('Failed to create WhatsApp account');
        }
        return response.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/whatsapp-accounts'] });
      setIsWhatsappDialogOpen(false);
      setSelectedWhatsappAccount(null);
      whatsappForm.reset();
      toast({
        title: selectedWhatsappAccount ? "WhatsApp account updated" : "WhatsApp account connected",
        description: "Your WhatsApp account has been successfully connected.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  
  // Messenger account mutation
  const messengerAccountMutation = useMutation({
    mutationFn: async (data: MessengerAccountFormValues) => {
      if (selectedMessengerAccount) {
        // Update existing account
        const response = await apiRequest('PATCH', `/api/messenger-accounts/${selectedMessengerAccount.id}`, data);
        if (!response.ok) {
          throw new Error('Failed to update Messenger account');
        }
        return response.json();
      } else {
        // Create new account
        const response = await apiRequest('POST', '/api/messenger-accounts', data);
        if (!response.ok) {
          throw new Error('Failed to create Messenger account');
        }
        return response.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messenger-accounts'] });
      setIsMessengerDialogOpen(false);
      setSelectedMessengerAccount(null);
      messengerForm.reset();
      toast({
        title: selectedMessengerAccount ? "Messenger account updated" : "Messenger account connected",
        description: "Your Messenger account has been successfully connected.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  
  // Email account form submission handler
  const onEmailSubmit = async (data: EmailAccountFormValues) => {
    emailAccountMutation.mutate(data);
  };
  
  // WhatsApp account form submission handler
  const onWhatsappSubmit = async (data: WhatsappAccountFormValues) => {
    whatsappAccountMutation.mutate(data);
  };
  
  // Messenger account form submission handler
  const onMessengerSubmit = async (data: MessengerAccountFormValues) => {
    messengerAccountMutation.mutate(data);
  };
  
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
                
                <div className="space-y-8 pt-4">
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
                <h3 className="text-base font-light text-white">Conversations</h3>
                <p className="text-sm text-white/60 font-light mb-4">
                  Connect your communication channels
                </p>
                
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Email Inboxes</span>
                    </div>
                    <button 
                      className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs"
                      onClick={() => {
                        setIsEmailDialogOpen(true);
                        setSelectedEmailAccount(null);
                        emailForm.reset({
                          email: '',
                          displayName: '',
                          host: '',
                          port: 993,
                          username: '',
                          password: '',
                          useSSL: true,
                        });
                      }}
                    >
                      Connect
                    </button>
                  </div>
                  
                  {emailAccounts && emailAccounts.length > 0 && (
                    <div className="py-2 space-y-2">
                      {emailAccounts.map((account: any) => (
                        <div key={account.id} className="ml-6 p-2 rounded-md bg-zinc-900/50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-white/70 text-xs">
                              {account.displayName ? account.displayName.substring(0, 1).toUpperCase() : account.email.substring(0, 1).toUpperCase()}
                            </div>
                            <div className="text-xs text-white/70">{account.displayName || account.email}</div>
                            {account.connectionStatus === 'connected' && (
                              <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              className="text-xs text-blue-400 hover:text-blue-300 px-2 py-1 rounded hover:bg-zinc-800"
                              onClick={async () => {
                                try {
                                  const response = await apiRequest('POST', `/api/email-accounts/${account.id}/import`, { limit: 20 });
                                  if (!response.ok) {
                                    throw new Error('Failed to import emails');
                                  }
                                  const result = await response.json();
                                  queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
                                  toast({
                                    title: "Emails imported",
                                    description: `Successfully imported ${result.count} email conversations`,
                                  });
                                } catch (error: any) {
                                  toast({
                                    title: "Import failed",
                                    description: error.message,
                                    variant: "destructive",
                                  });
                                }
                              }}
                            >
                              Import
                            </button>
                            <button 
                              className="text-xs text-white/50 hover:text-white/80"
                              onClick={() => {
                                emailForm.reset({
                                  email: account.email,
                                  displayName: account.displayName || '',
                                  host: account.host,
                                  port: account.port,
                                  username: account.username,
                                  password: account.password,
                                  useSSL: account.useSSL || true,
                                });
                                setSelectedEmailAccount(account);
                                setIsEmailDialogOpen(true);
                              }}
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between py-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">WhatsApp</span>
                    </div>
                    <button 
                      className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs"
                      onClick={() => {
                        setIsWhatsappDialogOpen(true);
                        setSelectedWhatsappAccount(null);
                        whatsappForm.reset({
                          phoneNumber: '',
                          displayName: '',
                          accountSid: '',
                          apiKey: '',
                        });
                      }}
                    >
                      Connect
                    </button>
                  </div>
                  
                  {whatsappAccounts && whatsappAccounts.length > 0 && (
                    <div className="py-2 space-y-2">
                      {whatsappAccounts.map((account: any) => (
                        <div key={account.id} className="ml-6 p-2 rounded-md bg-zinc-900/50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-white/70 text-xs">
                              {account.displayName ? account.displayName.substring(0, 1).toUpperCase() : account.phoneNumber.substring(0, 1).toUpperCase()}
                            </div>
                            <div className="text-xs text-white/70">{account.displayName || account.phoneNumber}</div>
                          </div>
                          <button 
                            className="text-xs text-white/50 hover:text-white/80"
                            onClick={() => {
                              whatsappForm.reset({
                                phoneNumber: account.phoneNumber,
                                displayName: account.displayName || '',
                                accountSid: account.accountSid,
                                apiKey: account.apiKey,
                              });
                              setSelectedWhatsappAccount(account);
                              setIsWhatsappDialogOpen(true);
                            }}
                          >
                            Edit
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <Facebook className="h-4 w-4 text-white/40" />
                      <span className="text-sm text-white/80">Messenger</span>
                    </div>
                    <button 
                      className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs"
                      onClick={() => {
                        setIsMessengerDialogOpen(true);
                        setSelectedMessengerAccount(null);
                        messengerForm.reset({
                          pageName: '',
                          pageId: '',
                          displayName: '',
                          accessToken: '',
                        });
                      }}
                    >
                      Connect
                    </button>
                  </div>
                  
                  {messengerAccounts && messengerAccounts.length > 0 && (
                    <div className="py-2 space-y-2">
                      {messengerAccounts.map((account: any) => (
                        <div key={account.id} className="ml-6 p-2 rounded-md bg-zinc-900/50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-white/70 text-xs">
                              {account.displayName ? account.displayName.substring(0, 1).toUpperCase() : account.pageName.substring(0, 1).toUpperCase()}
                            </div>
                            <div className="text-xs text-white/70">{account.displayName || account.pageName}</div>
                          </div>
                          <button 
                            className="text-xs text-white/50 hover:text-white/80"
                            onClick={() => {
                              messengerForm.reset({
                                pageName: account.pageName,
                                pageId: account.pageId,
                                displayName: account.displayName || '',
                                accessToken: account.accessToken,
                              });
                              setSelectedMessengerAccount(account);
                              setIsMessengerDialogOpen(true);
                            }}
                          >
                            Edit
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          
          {/* Form Integrations */}
          {activeTab === 'forms' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-light text-white">Forms</h3>
                <p className="text-sm text-white/60 font-light mb-4">
                  Connect payment processors for forms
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
                <h3 className="text-base font-light text-white">Tasks</h3>
                <p className="text-sm text-white/60 font-light mb-4">
                  Sync with external calendars and meeting tools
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
      
      {/* Email Account Dialog */}
      <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/5 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedEmailAccount ? "Edit Email Account" : "Connect Email Account"}
            </DialogTitle>
            <DialogDescription className="text-white/60">
              {selectedEmailAccount 
                ? "Update your email account settings to fix connection issues."
                : "Connect your email account to import conversations. We use IMAP to access your emails without storing them permanently."}
              <div className="mt-2 p-2 bg-zinc-900 rounded border border-white/10 text-xs">
                <p className="font-medium mb-1 text-amber-300">Tips for connecting email:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>For Gmail: Use app password, not your regular password</li>
                  <li>Common hosts: imap.gmail.com, outlook.office365.com, imap.mail.yahoo.com</li>
                  <li>Most email services use port 993 with SSL enabled</li>
                  <li>Username is typically your full email address</li>
                </ul>
              </div>
            </DialogDescription>
          </DialogHeader>
          <Form {...emailForm}>
            <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-6">
              <FormField
                control={emailForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Email Address</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="you@example.com" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={emailForm.control}
                name="displayName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Display Name (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Work Email" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      A friendly name to identify this account
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={emailForm.control}
                  name="host"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80">IMAP Host</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="imap.example.com" 
                          {...field} 
                          className="bg-zinc-900 border-white/10 text-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={emailForm.control}
                  name="port"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80">Port</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          {...field} 
                          className="bg-zinc-900 border-white/10 text-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={emailForm.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Username</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      Usually your full email address
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={emailForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Password</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      For Gmail or Google Workspace, use an app password (not your regular password).
                      Visit: myaccount.google.com → Security → App passwords
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={emailForm.control}
                name="useSSL"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border border-white/10 p-3">
                    <div className="space-y-0.5">
                      <FormLabel className="text-white/80">Use SSL</FormLabel>
                      <FormDescription className="text-white/40">
                        Secure connection to your email server
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button 
                  type="submit" 
                  disabled={emailAccountMutation.isPending}
                  className="bg-white text-black hover:bg-white/90"
                >
                  {emailAccountMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {selectedEmailAccount ? "Updating..." : "Connecting..."}
                    </>
                  ) : (
                    <>{selectedEmailAccount ? "Update Account" : "Connect Account"}</>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      
      {/* WhatsApp Account Dialog */}
      <Dialog open={isWhatsappDialogOpen} onOpenChange={setIsWhatsappDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/5 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedWhatsappAccount ? "Edit WhatsApp Account" : "Connect WhatsApp Account"}
            </DialogTitle>
            <DialogDescription className="text-white/60">
              {selectedWhatsappAccount 
                ? "Update your WhatsApp account settings to fix connection issues."
                : "Connect your WhatsApp Business account to integrate messages. We use the WhatsApp Business API to access your messages."}
              <div className="mt-2 p-2 bg-zinc-900 rounded border border-white/10 text-xs">
                <p className="font-medium mb-1 text-amber-300">Tips for connecting WhatsApp:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>You'll need your WhatsApp Business API credentials</li>
                  <li>The phone number must include country code (e.g., +14155552671)</li>
                  <li>API Key and Account SID are from your WhatsApp Business provider</li>
                </ul>
              </div>
            </DialogDescription>
          </DialogHeader>
          <Form {...whatsappForm}>
            <form onSubmit={whatsappForm.handleSubmit(onWhatsappSubmit)} className="space-y-6">
              <FormField
                control={whatsappForm.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Phone Number</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="+14155552671" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      Your WhatsApp business number with country code
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={whatsappForm.control}
                name="displayName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Display Name (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Business WhatsApp" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      A friendly name to identify this account
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={whatsappForm.control}
                name="accountSid"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Account SID</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={whatsappForm.control}
                name="apiKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">API Key</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button 
                  type="submit" 
                  disabled={whatsappAccountMutation.isPending}
                  className="bg-white text-black hover:bg-white/90"
                >
                  {whatsappAccountMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {selectedWhatsappAccount ? "Updating..." : "Connecting..."}
                    </>
                  ) : (
                    <>{selectedWhatsappAccount ? "Update Account" : "Connect Account"}</>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      
      {/* Messenger Account Dialog */}
      <Dialog open={isMessengerDialogOpen} onOpenChange={setIsMessengerDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/5 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedMessengerAccount ? "Edit Messenger Account" : "Connect Messenger Account"}
            </DialogTitle>
            <DialogDescription className="text-white/60">
              {selectedMessengerAccount 
                ? "Update your Messenger account settings to fix connection issues."
                : "Connect your Facebook page to integrate Messenger conversations. We use the Facebook Graph API to access your messages."}
              <div className="mt-2 p-2 bg-zinc-900 rounded border border-white/10 text-xs">
                <p className="font-medium mb-1 text-amber-300">Tips for connecting Messenger:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>You'll need a Facebook Page and Messenger setup for that page</li>
                  <li>Access Token must have 'pages_messaging' permission</li>
                  <li>Find your Page ID in your Facebook Page settings</li>
                </ul>
              </div>
            </DialogDescription>
          </DialogHeader>
          <Form {...messengerForm}>
            <form onSubmit={messengerForm.handleSubmit(onMessengerSubmit)} className="space-y-6">
              <FormField
                control={messengerForm.control}
                name="pageName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Page Name</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="My Business Page" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={messengerForm.control}
                name="pageId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Page ID</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="123456789012345" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={messengerForm.control}
                name="displayName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Display Name (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Business Messenger" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      A friendly name to identify this account
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={messengerForm.control}
                name="accessToken"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/80">Access Token</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        {...field} 
                        className="bg-zinc-900 border-white/10 text-white"
                      />
                    </FormControl>
                    <FormDescription className="text-white/40">
                      Your page access token with 'pages_messaging' permission
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button 
                  type="submit" 
                  disabled={messengerAccountMutation.isPending}
                  className="bg-white text-black hover:bg-white/90"
                >
                  {messengerAccountMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {selectedMessengerAccount ? "Updating..." : "Connecting..."}
                    </>
                  ) : (
                    <>{selectedMessengerAccount ? "Update Account" : "Connect Account"}</>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}