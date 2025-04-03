import { useState, useEffect } from "react";
import ConversationList from "../components/conversations/ConversationList";
import ConversationDetail from "../components/conversations/ConversationDetail";
import { Conversation, EmailAccount, WhatsappAccount, MessengerAccount } from "@shared/schema";
import { useConversations } from "@/hooks/useConversations";
import { useLocation } from "wouter";
import { 
  Filter, 
  Plus,
  Search,
  Mail,
  Loader2,
  MessageCircle,
  Facebook
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Define form schema
const emailAccountSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  host: z.string().min(1, { message: "Host is required" }),
  port: z.coerce.number().int().positive({ message: "Port must be a positive number" }),
  username: z.string().min(1, { message: "Username is required" }),
  password: z.string().min(1, { message: "Password is required" }),
  displayName: z.string().optional(),
  useSSL: z.boolean().default(true)
});

// WhatsApp account schema
const whatsappAccountSchema = z.object({
  phoneNumber: z.string().min(1, { message: "Phone number is required" }),
  apiKey: z.string().min(1, { message: "API key is required" }),
  displayName: z.string().optional()
});

// Messenger account schema
const messengerAccountSchema = z.object({
  pageId: z.string().min(1, { message: "Page ID is required" }),
  accessToken: z.string().min(1, { message: "Access token is required" }),
  displayName: z.string().optional()
});

type EmailAccountFormValues = z.infer<typeof emailAccountSchema>;
type WhatsappAccountFormValues = z.infer<typeof whatsappAccountSchema>;
type MessengerAccountFormValues = z.infer<typeof messengerAccountSchema>;

export default function Conversations() {
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [isWhatsappDialogOpen, setIsWhatsappDialogOpen] = useState(false);
  const [isMessengerDialogOpen, setIsMessengerDialogOpen] = useState(false);
  const [selectedEmailAccount, setSelectedEmailAccount] = useState<EmailAccount | null>(null);
  const [selectedWhatsappAccount, setSelectedWhatsappAccount] = useState<WhatsappAccount | null>(null);
  const [selectedMessengerAccount, setSelectedMessengerAccount] = useState<MessengerAccount | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [_location, setLocation] = useLocation();
  
  // Get URL parameters
  const params = new URLSearchParams(window.location.search);
  const channelParam = params.get('channel');
  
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
  
  // Set active channel based on URL parameter if present
  useEffect(() => {
    if (channelParam && ['all', 'email', 'sms', 'whatsapp', 'internal'].includes(channelParam)) {
      setActiveChannel(channelParam);
      
      // Clear the URL parameter to avoid maintaining state in URL
      // This prevents the channel from being re-selected on page refresh
      setLocation('/conversations');
    }
  }, [channelParam, setActiveChannel, setLocation]);
  
  // Fetch email accounts
  const { data: emailAccounts, isLoading: isLoadingEmailAccounts } = useQuery({
    queryKey: ['/api/email-accounts'],
    queryFn: async () => {
      try {
        const res = await apiRequest('GET', '/api/email-accounts');
        return await res.json();
      } catch (error) {
        // Show no error toast here - just return empty array
        // This is expected if the user hasn't set up email yet
        return [];
      }
    }
  });
  
  // Fetch WhatsApp accounts
  const { data: whatsappAccounts, isLoading: isLoadingWhatsappAccounts } = useQuery({
    queryKey: ['/api/whatsapp-accounts'],
    queryFn: async () => {
      try {
        const res = await apiRequest('GET', '/api/whatsapp-accounts');
        return await res.json();
      } catch (error) {
        // Show no error toast here - just return empty array
        return [];
      }
    }
  });
  
  // Fetch Messenger accounts
  const { data: messengerAccounts, isLoading: isLoadingMessengerAccounts } = useQuery({
    queryKey: ['/api/messenger-accounts'],
    queryFn: async () => {
      try {
        const res = await apiRequest('GET', '/api/messenger-accounts');
        return await res.json();
      } catch (error) {
        // Show no error toast here - just return empty array
        return [];
      }
    }
  });
  
  // Add or update email account
  const emailAccountMutation = useMutation({
    mutationFn: async (data: EmailAccountFormValues & { id?: number }) => {
      const { id, ...accountData } = data;
      
      // If id exists, update the account; otherwise create a new one
      if (id) {
        const res = await apiRequest('PATCH', `/api/email-accounts/${id}`, accountData);
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || 'Failed to update email account');
        }
        return await res.json();
      } else {
        const res = await apiRequest('POST', '/api/email-accounts', accountData);
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || 'Failed to add email account');
        }
        return await res.json();
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
      setIsEmailDialogOpen(false);
      setSelectedEmailAccount(null);
      toast({
        title: selectedEmailAccount ? "Email account updated" : "Email account connected",
        description: selectedEmailAccount 
          ? "Your email account has been updated successfully." 
          : "Your email account has been connected successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: selectedEmailAccount ? "Failed to update email account" : "Failed to connect email account",
        description: error.message,
        variant: "destructive",
      });
    }
  });
  
  // Import emails
  const importEmailsMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest('POST', `/api/email-accounts/${id}/import`);
      if (!res.ok) {
        // Try to get a more detailed error message from the response
        try {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Failed to import emails');
        } catch (e) {
          // If we can't parse the response, use a generic error
          throw new Error('Failed to import emails');
        }
      }
      return await res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Emails imported",
        description: data.message || `Successfully imported ${data.count} conversation(s)`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
    },
    onError: (error) => {
      // Format specific error messages to be more user-friendly
      let errorMessage = error.message;
      
      if (errorMessage.includes('Invalid credentials')) {
        errorMessage = 'Invalid email credentials. For Gmail, try using an app password.';
      } else if (errorMessage.includes('self-signed certificate')) {
        errorMessage = 'Server uses an untrusted certificate. Try a different email provider.';
      }
      
      toast({
        title: "Failed to import emails",
        description: errorMessage,
        variant: "destructive",
      });
      
      // Refresh email accounts to show the updated error status
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
    }
  });
  
  // Add or update WhatsApp account
  const whatsappAccountMutation = useMutation({
    mutationFn: async (data: WhatsappAccountFormValues & { id?: number }) => {
      const { id, ...accountData } = data;
      
      // If id exists, update the account; otherwise create a new one
      if (id) {
        const res = await apiRequest('PATCH', `/api/whatsapp-accounts/${id}`, accountData);
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || 'Failed to update WhatsApp account');
        }
        return await res.json();
      } else {
        const res = await apiRequest('POST', '/api/whatsapp-accounts', accountData);
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || 'Failed to add WhatsApp account');
        }
        return await res.json();
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/whatsapp-accounts'] });
      setIsWhatsappDialogOpen(false);
      setSelectedWhatsappAccount(null);
      toast({
        title: selectedWhatsappAccount ? "WhatsApp account updated" : "WhatsApp account connected",
        description: selectedWhatsappAccount 
          ? "Your WhatsApp account has been updated successfully." 
          : "Your WhatsApp account has been connected successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: selectedWhatsappAccount ? "Failed to update WhatsApp account" : "Failed to connect WhatsApp account",
        description: error.message,
        variant: "destructive",
      });
    }
  });
  
  // Test WhatsApp connection
  const testWhatsappMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest('POST', `/api/whatsapp-accounts/${id}/test`);
      if (!res.ok) {
        try {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Failed to test WhatsApp connection');
        } catch (e) {
          throw new Error('Failed to test WhatsApp connection');
        }
      }
      return await res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "WhatsApp connection tested",
        description: data.message || "WhatsApp connection is working properly.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/whatsapp-accounts'] });
    },
    onError: (error) => {
      toast({
        title: "Failed to test WhatsApp connection",
        description: error.message,
        variant: "destructive",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/whatsapp-accounts'] });
    }
  });
  
  // Add or update Messenger account
  const messengerAccountMutation = useMutation({
    mutationFn: async (data: MessengerAccountFormValues & { id?: number }) => {
      const { id, ...accountData } = data;
      
      // If id exists, update the account; otherwise create a new one
      if (id) {
        const res = await apiRequest('PATCH', `/api/messenger-accounts/${id}`, accountData);
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || 'Failed to update Messenger account');
        }
        return await res.json();
      } else {
        const res = await apiRequest('POST', '/api/messenger-accounts', accountData);
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || 'Failed to add Messenger account');
        }
        return await res.json();
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/messenger-accounts'] });
      setIsMessengerDialogOpen(false);
      setSelectedMessengerAccount(null);
      toast({
        title: selectedMessengerAccount ? "Messenger account updated" : "Messenger account connected",
        description: selectedMessengerAccount 
          ? "Your Messenger account has been updated successfully." 
          : "Your Messenger account has been connected successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: selectedMessengerAccount ? "Failed to update Messenger account" : "Failed to connect Messenger account",
        description: error.message,
        variant: "destructive",
      });
    }
  });
  
  // Test Messenger connection
  const testMessengerMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest('POST', `/api/messenger-accounts/${id}/test`);
      if (!res.ok) {
        try {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Failed to test Messenger connection');
        } catch (e) {
          throw new Error('Failed to test Messenger connection');
        }
      }
      return await res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Messenger connection tested",
        description: data.message || "Messenger connection is working properly.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/messenger-accounts'] });
    },
    onError: (error) => {
      toast({
        title: "Failed to test Messenger connection",
        description: error.message,
        variant: "destructive",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/messenger-accounts'] });
    }
  });

  // Setup email form
  const emailForm = useForm<EmailAccountFormValues>({
    resolver: zodResolver(emailAccountSchema),
    defaultValues: {
      email: '',
      host: '',
      port: 993,
      username: '',
      password: '',
      displayName: '',
      useSSL: true
    }
  });

  // Handle email form submission
  const onEmailSubmit = (data: EmailAccountFormValues) => {
    const submissionData = selectedEmailAccount 
      ? { ...data, id: selectedEmailAccount.id } 
      : data;
    
    emailAccountMutation.mutate(submissionData);
  };
  
  // Setup WhatsApp form
  const whatsappForm = useForm<WhatsappAccountFormValues>({
    resolver: zodResolver(whatsappAccountSchema),
    defaultValues: {
      phoneNumber: '',
      apiKey: '',
      displayName: ''
    }
  });
  
  // Handle WhatsApp form submission
  const onWhatsappSubmit = (data: WhatsappAccountFormValues) => {
    const submissionData = selectedWhatsappAccount
      ? { ...data, id: selectedWhatsappAccount.id }
      : data;
      
    whatsappAccountMutation.mutate(submissionData);
  };
  
  // Setup Messenger form
  const messengerForm = useForm<MessengerAccountFormValues>({
    resolver: zodResolver(messengerAccountSchema),
    defaultValues: {
      pageId: '',
      accessToken: '',
      displayName: ''
    }
  });
  
  // Handle Messenger form submission
  const onMessengerSubmit = (data: MessengerAccountFormValues) => {
    const submissionData = selectedMessengerAccount
      ? { ...data, id: selectedMessengerAccount.id }
      : data;
      
    messengerAccountMutation.mutate(submissionData);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-light text-white/90">Conversations</h2>
          <div className="flex space-x-2">
            <button 
              className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 text-white/40 hover:text-white/70 transition-colors duration-200 rounded-md text-xs font-light"
            >
              <Filter className="h-3.5 w-3.5" />
              Filter
            </button>
            <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
              <DialogTrigger asChild>
                <button 
                  className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 text-white/40 hover:text-white/70 transition-colors duration-200 rounded-md text-xs font-light"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Connect Email
                </button>
              </DialogTrigger>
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
                  <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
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
            <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 transition-colors duration-200 rounded-md text-white/40 hover:text-white/70 text-xs font-light">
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
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'all' 
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => setActiveChannel('all')}
                >
                  All Messages
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'email' 
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => setActiveChannel('email')}
                >
                  Email
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'sms' 
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => setActiveChannel('sms')}
                >
                  SMS
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'whatsapp' 
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => setActiveChannel('whatsapp')}
                >
                  WhatsApp
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'internal' 
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => setActiveChannel('internal')}
                >
                  Internal
                </button>
              </div>
            </div>
            
            {/* Email Accounts (shown only when Email channel is selected) */}
            {activeChannel === 'email' && (
              <div className="border-b border-white/5">
                <div className="p-3">
                  <div className="text-xs text-white/40 font-light mb-2">Connected Email Accounts</div>
                  {isLoadingEmailAccounts ? (
                    <div className="space-y-2">
                      {[1, 2].map(i => (
                        <div key={i} className="flex items-center space-x-2 p-2">
                          <Skeleton className="h-8 w-8 rounded-full bg-zinc-900" />
                          <div className="space-y-1 flex-1">
                            <Skeleton className="h-3 w-24 bg-zinc-900" />
                            <Skeleton className="h-2 w-36 bg-zinc-900" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : emailAccounts && emailAccounts.length > 0 ? (
                    <div className="space-y-1">
                      {emailAccounts.map((account: EmailAccount) => (
                        <div 
                          key={account.id}
                          className="flex items-center justify-between p-2 rounded-md hover:bg-zinc-900 transition-colors duration-200"
                        >
                          <div className="flex items-center space-x-2">
                            <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center text-white/70 text-xs">
                              {account.displayName ? account.displayName.substring(0, 1).toUpperCase() : account.email.substring(0, 1).toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm font-light text-white/80">
                                {account.displayName || account.email}
                              </div>
                              <div className="text-xs text-white/40">
                                {account.connectionStatus === 'connected' ? (
                                  <span className="text-green-400/80">Connected</span>
                                ) : account.connectionStatus === 'error' ? (
                                  <div>
                                    <span className="text-red-400/80">Connection error</span>
                                    {account.error && (
                                      <div className="text-xs text-red-400/70 mt-1 max-w-[200px] truncate" title={account.error}>
                                        {account.error.includes('Invalid credentials') ? 
                                          'Invalid password (try an app password)' : 
                                          account.error}
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-white/30">Disconnected</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-1">
                            <button
                              className="text-xs text-white/60 hover:text-white/90 px-2 py-1 rounded hover:bg-zinc-800"
                              onClick={() => {
                                // Populate form with existing account data
                                emailForm.reset({
                                  email: account.email,
                                  host: account.host,
                                  port: account.port,
                                  username: account.username,
                                  password: account.password,
                                  displayName: account.displayName || '',
                                  useSSL: account.useSSL || true,
                                });
                                setSelectedEmailAccount(account);
                                setIsEmailDialogOpen(true);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              className="text-xs text-white/60 hover:text-white/90 px-2 py-1 rounded hover:bg-zinc-800"
                              onClick={() => importEmailsMutation.mutate(account.id)}
                              disabled={importEmailsMutation.isPending}
                            >
                              {importEmailsMutation.isPending ? (
                                <Loader2 className="h-3 w-3 animate-spin" />
                              ) : (
                                "Import"
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-4">
                      <p className="text-sm text-white/40 font-light">
                        No email accounts connected yet
                      </p>
                      <button
                        onClick={() => setIsEmailDialogOpen(true)}
                        className="mt-2 text-xs font-light text-white/60 hover:text-white/90 underline"
                      >
                        Connect your first email account
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Conversation list */}
            {isLoadingConversations ? (
              <div className="p-3 space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2">
                      <Skeleton className="h-10 w-10 rounded-full bg-zinc-900" />
                      <div className="space-y-1 flex-1">
                        <Skeleton className="h-4 w-24 bg-zinc-900" />
                        <Skeleton className="h-3 w-full bg-zinc-900" />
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
                  <div className="bg-zinc-950 border border-white/5 p-4 rounded-full inline-flex items-center justify-center mb-4">
                    <MessageSquare className="h-6 w-6 text-white/30" />
                  </div>
                  <h3 className="text-lg font-light text-white/80 mb-1">No conversation selected</h3>
                  <p className="text-sm text-white/40 font-light">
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
