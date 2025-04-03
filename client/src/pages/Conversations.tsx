import { useState, useEffect } from "react";
import ConversationList from "../components/conversations/ConversationList";
import ConversationDetail from "../components/conversations/ConversationDetail";
import { Conversation, EmailAccount, WhatsappAccount, MessengerAccount, CustomView } from "@shared/schema";
import { useConversations } from "@/hooks/useConversations";
import { useLocation } from "wouter";
import { 
  Filter, 
  Plus,
  Search,
  Mail,
  Loader2,
  MessageCircle,
  Facebook,
  FolderPlus,
  Folder,
  Edit,
  Trash2,
  MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { 
  insertEmailAccountSchema, 
  insertWhatsappAccountSchema, 
  insertMessengerAccountSchema,
  insertCustomViewSchema
} from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";

// Define form validation schemas
const emailAccountSchema = insertEmailAccountSchema.omit({ userId: true }).extend({
  displayName: z.string().optional(),
});

const whatsappAccountSchema = insertWhatsappAccountSchema.omit({ userId: true }).extend({
  displayName: z.string().optional(),
});

const messengerAccountSchema = insertMessengerAccountSchema.omit({ userId: true }).extend({
  displayName: z.string().optional(),
});

// Define custom view schema
const customViewSchema = insertCustomViewSchema.omit({ userId: true }).extend({
  name: z.string().min(1, "Name is required"),
  icon: z.string().default("folder"),
  color: z.string().default("#FFFFFF"),
  filters: z.object({
    category: z.string().optional(),
    keywords: z.array(z.string()).optional(),
    channelType: z.string().optional(),
  }).optional().default({}),
  isDefault: z.boolean().default(false),
  sortOrder: z.number().default(0),
});

// Define types for form values
type EmailAccountFormValues = z.infer<typeof emailAccountSchema>;
type WhatsappAccountFormValues = z.infer<typeof whatsappAccountSchema>;
type MessengerAccountFormValues = z.infer<typeof messengerAccountSchema>;
type CustomViewFormValues = z.infer<typeof customViewSchema>;

export default function Conversations() {
  const { conversations, isLoading: isLoadingConversations } = useConversations();
  const [activeChannel, setActiveChannel] = useState<'all' | 'email' | 'sms' | 'whatsapp' | 'internal'>('all');
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // Email account state and dialog
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [selectedEmailAccount, setSelectedEmailAccount] = useState<EmailAccount | null>(null);
  
  // WhatsApp account state and dialog
  const [isWhatsappDialogOpen, setIsWhatsappDialogOpen] = useState(false);
  const [selectedWhatsappAccount, setSelectedWhatsappAccount] = useState<WhatsappAccount | null>(null);
  
  // Messenger account state and dialog
  const [isMessengerDialogOpen, setIsMessengerDialogOpen] = useState(false);
  const [selectedMessengerAccount, setSelectedMessengerAccount] = useState<MessengerAccount | null>(null);
  
  // Custom view state and dialog
  const [isCustomViewDialogOpen, setIsCustomViewDialogOpen] = useState(false);
  const [selectedCustomView, setSelectedCustomView] = useState<CustomView | null>(null);
  const [activeCustomView, setActiveCustomView] = useState<number | null>(null);
  
  // Form hooks
  const emailForm = useForm<EmailAccountFormValues>({
    resolver: zodResolver(emailAccountSchema),
    defaultValues: {
      email: "",
      host: "",
      port: 993,
      username: "",
      password: "",
      displayName: "",
      useSSL: true,
    },
  });
  
  const whatsappForm = useForm<WhatsappAccountFormValues>({
    resolver: zodResolver(whatsappAccountSchema),
    defaultValues: {
      phoneNumber: "",
      apiKey: "",
      accountSid: "",
      displayName: "",
    },
  });
  
  const messengerForm = useForm<MessengerAccountFormValues>({
    resolver: zodResolver(messengerAccountSchema),
    defaultValues: {
      pageId: "",
      accessToken: "",
      pageName: "",
      displayName: "",
    },
  });
  
  const customViewForm = useForm<CustomViewFormValues>({
    resolver: zodResolver(customViewSchema),
    defaultValues: {
      name: "",
      icon: "folder",
      color: "#FFFFFF",
      filters: {
        category: "",
        keywords: [],
        channelType: "",
      },
      isDefault: false,
      sortOrder: 0,
    },
  });

  // Fetch email accounts
  const { 
    data: emailAccounts, 
    isLoading: isLoadingEmailAccounts, 
    refetch: refetchEmailAccounts
  } = useQuery({
    queryKey: ['/api/email-accounts'],
    enabled: activeChannel === 'email',
  });
  
  // Fetch WhatsApp accounts
  const { 
    data: whatsappAccounts, 
    isLoading: isLoadingWhatsappAccounts, 
    refetch: refetchWhatsappAccounts
  } = useQuery({
    queryKey: ['/api/whatsapp-accounts'],
    enabled: activeChannel === 'whatsapp',
  });
  
  // Fetch Messenger accounts
  const { 
    data: messengerAccounts, 
    isLoading: isLoadingMessengerAccounts, 
    refetch: refetchMessengerAccounts
  } = useQuery({
    queryKey: ['/api/messenger-accounts'],
    enabled: activeChannel === 'messenger',
  });
  
  // Fetch Custom Views
  const { 
    data: customViews, 
    isLoading: isLoadingCustomViews, 
    refetch: refetchCustomViews
  } = useQuery({
    queryKey: ['/api/custom-views'],
  });
  
  // Fetch messages for selected conversation
  const { 
    data: messages, 
    isLoading: isLoadingMessages, 
    refetch: refetchMessages 
  } = useQuery({
    queryKey: ['/api/conversations', activeConversation?.id, 'messages'],
    enabled: !!activeConversation?.id,
  });
  
  // Mutations
  const emailAccountMutation = useMutation({
    mutationFn: async (data: EmailAccountFormValues & { id?: number }) => {
      const { id, ...formData } = data;
      if (id) {
        // Update existing account
        return apiRequest('PATCH', `/api/email-accounts/${id}`, formData);
      } else {
        // Create new account
        return apiRequest('POST', '/api/email-accounts', formData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
      setIsEmailDialogOpen(false);
      setSelectedEmailAccount(null);
      emailForm.reset();
      toast({
        title: selectedEmailAccount ? "Email account updated" : "Email account connected",
        description: selectedEmailAccount 
          ? "Your email account has been successfully updated." 
          : "Your email account has been successfully connected.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to save email account",
        description: error.message || "An error occurred while saving your email account. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const whatsappAccountMutation = useMutation({
    mutationFn: async (data: WhatsappAccountFormValues & { id?: number }) => {
      const { id, ...formData } = data;
      if (id) {
        // Update existing account
        return apiRequest('PATCH', `/api/whatsapp-accounts/${id}`, formData);
      } else {
        // Create new account
        return apiRequest('POST', '/api/whatsapp-accounts', formData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/whatsapp-accounts'] });
      setIsWhatsappDialogOpen(false);
      setSelectedWhatsappAccount(null);
      whatsappForm.reset();
      toast({
        title: selectedWhatsappAccount ? "WhatsApp account updated" : "WhatsApp account connected",
        description: selectedWhatsappAccount 
          ? "Your WhatsApp account has been successfully updated." 
          : "Your WhatsApp account has been successfully connected.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to save WhatsApp account",
        description: error.message || "An error occurred while saving your WhatsApp account. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  const messengerAccountMutation = useMutation({
    mutationFn: async (data: MessengerAccountFormValues & { id?: number }) => {
      const { id, ...formData } = data;
      if (id) {
        // Update existing account
        return apiRequest('PATCH', `/api/messenger-accounts/${id}`, formData);
      } else {
        // Create new account
        return apiRequest('POST', '/api/messenger-accounts', formData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messenger-accounts'] });
      setIsMessengerDialogOpen(false);
      setSelectedMessengerAccount(null);
      messengerForm.reset();
      toast({
        title: selectedMessengerAccount ? "Messenger account updated" : "Messenger account connected",
        description: selectedMessengerAccount 
          ? "Your Messenger account has been successfully updated." 
          : "Your Messenger account has been successfully connected.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to save Messenger account",
        description: error.message || "An error occurred while saving your Messenger account. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Import emails from account
  const importEmailsMutation = useMutation({
    mutationFn: (accountId: number) => {
      return apiRequest('POST', `/api/email-accounts/${accountId}/import`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
      toast({
        title: "Emails imported successfully",
        description: "Your emails have been imported and are now available in your conversations.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to import emails",
        description: error.message || "An error occurred while importing your emails. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Custom view mutation
  const customViewMutation = useMutation({
    mutationFn: async (data: CustomViewFormValues & { id?: number }) => {
      const { id, ...formData } = data;
      if (id) {
        // Update existing view
        return apiRequest('PATCH', `/api/custom-views/${id}`, formData);
      } else {
        // Create new view
        return apiRequest('POST', '/api/custom-views', formData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/custom-views'] });
      setIsCustomViewDialogOpen(false);
      setSelectedCustomView(null);
      customViewForm.reset();
      toast({
        title: selectedCustomView ? "View updated" : "View created",
        description: selectedCustomView 
          ? "Your custom view has been successfully updated." 
          : "Your custom view has been successfully created.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to save view",
        description: error.message || "An error occurred while saving your custom view. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Delete custom view mutation
  const deleteCustomViewMutation = useMutation({
    mutationFn: (id: number) => {
      return apiRequest('DELETE', `/api/custom-views/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/custom-views'] });
      queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
      setActiveCustomView(null);
      toast({
        title: "View deleted",
        description: "Your custom view has been successfully deleted.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to delete view",
        description: error.message || "An error occurred while deleting your custom view. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // Message sending mutation
  const sendMessageMutation = useMutation({
    mutationFn: (content: string) => {
      if (!activeConversation) throw new Error("No conversation selected");
      return apiRequest('POST', '/api/messages', {
        content,
        conversationId: activeConversation.id,
        sender: 'user'
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/conversations', activeConversation?.id, 'messages'] });
      queryClient.invalidateQueries({ queryKey: ['/api/conversations'] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "An error occurred while sending your message. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // AI suggested reply mutation
  const suggestReplyMutation = useMutation({
    mutationFn: (conversationId: number) => {
      return apiRequest('POST', `/api/assistant/suggest-reply`, { conversationId });
    },
    onSuccess: (data) => {
      setSuggestedReply(data.reply);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to generate reply suggestion",
        description: error.message || "An error occurred while generating a reply suggestion. Please try again.",
        variant: "destructive",
      });
    },
  });
  
  // State for suggested reply
  const [suggestedReply, setSuggestedReply] = useState<string | null>(null);
  
  // Form submission handlers
  const onEmailSubmit = (data: EmailAccountFormValues) => {
    const payload = selectedEmailAccount 
      ? { ...data, id: selectedEmailAccount.id } 
      : data;
    emailAccountMutation.mutate(payload);
  };
  
  const onWhatsappSubmit = (data: WhatsappAccountFormValues) => {
    const payload = selectedWhatsappAccount 
      ? { ...data, id: selectedWhatsappAccount.id } 
      : data;
    whatsappAccountMutation.mutate(payload);
  };
  
  const onMessengerSubmit = (data: MessengerAccountFormValues) => {
    const payload = selectedMessengerAccount 
      ? { ...data, id: selectedMessengerAccount.id } 
      : data;
    messengerAccountMutation.mutate(payload);
  };
  
  const onCustomViewSubmit = (data: CustomViewFormValues) => {
    const payload = selectedCustomView 
      ? { ...data, id: selectedCustomView.id } 
      : data;
    customViewMutation.mutate(payload);
  };
  
  // Conversation selection
  const selectConversation = (conversation: Conversation) => {
    setActiveConversation(conversation);
  };
  
  // Message sending
  const sendMessage = (content: string) => {
    sendMessageMutation.mutate(content);
  };
  
  // Get AI-suggested reply
  const getSuggestedReply = () => {
    if (activeConversation) {
      suggestReplyMutation.mutate(activeConversation.id);
    }
  };
  
  // Clear suggested reply when changing conversations
  useEffect(() => {
    setSuggestedReply(null);
  }, [activeConversation]);
  
  // Reset form when dialog is closed
  useEffect(() => {
    if (!isEmailDialogOpen) {
      emailForm.reset();
      setSelectedEmailAccount(null);
    }
  }, [isEmailDialogOpen, emailForm]);
  
  useEffect(() => {
    if (!isWhatsappDialogOpen) {
      whatsappForm.reset();
      setSelectedWhatsappAccount(null);
    }
  }, [isWhatsappDialogOpen, whatsappForm]);
  
  useEffect(() => {
    if (!isMessengerDialogOpen) {
      messengerForm.reset();
      setSelectedMessengerAccount(null);
    }
  }, [isMessengerDialogOpen, messengerForm]);
  
  useEffect(() => {
    if (!isCustomViewDialogOpen) {
      customViewForm.reset();
      setSelectedCustomView(null);
    }
  }, [isCustomViewDialogOpen, customViewForm]);

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-zinc-950 border-b border-white/5 p-3 flex items-center justify-between">
          <h1 className="text-xl font-light text-white">Conversations</h1>
          <div className="flex items-center gap-3">
            {/* Email account dialog */}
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
            
            {/* WhatsApp account dialog */}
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
                  <form onSubmit={whatsappForm.handleSubmit(onWhatsappSubmit)} className="space-y-4">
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
            
            {/* Messenger account dialog */}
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
                  <form onSubmit={messengerForm.handleSubmit(onMessengerSubmit)} className="space-y-4">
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
            
            {/* Views */}
            <div className="p-3 border-b border-white/5">
              <div className="flex justify-between items-center mb-2">
                <div className="text-xs text-white/40 font-light">Views</div>
                <Dialog open={isCustomViewDialogOpen} onOpenChange={setIsCustomViewDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-5 w-5 rounded-full"
                      onClick={() => {
                        setSelectedCustomView(null);
                        customViewForm.reset({
                          name: "",
                          icon: "folder",
                          color: "#FFFFFF",
                          filters: {
                            category: "",
                            keywords: [],
                            channelType: "",
                          },
                          isDefault: false,
                          sortOrder: 0,
                        });
                      }}
                    >
                      <FolderPlus className="h-3.5 w-3.5 text-white/40" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/5 text-white">
                    <DialogHeader>
                      <DialogTitle className="text-white">
                        {selectedCustomView ? "Edit View" : "Create New View"}
                      </DialogTitle>
                      <DialogDescription className="text-white/60">
                        {selectedCustomView 
                          ? "Update your view settings." 
                          : "Create a custom view to organize conversations. Views filter conversations based on keywords, channel types, or other criteria."}
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...customViewForm}>
                      <form onSubmit={customViewForm.handleSubmit(onCustomViewSubmit)} className="space-y-4">
                        <FormField
                          control={customViewForm.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">View Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="e.g., Patient Inquiries" 
                                  {...field} 
                                  className="bg-zinc-900 border-white/10 text-white"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={customViewForm.control}
                          name="filters.category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">Category Filter (Optional)</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="e.g., patient, billing, appointment" 
                                  {...field} 
                                  className="bg-zinc-900 border-white/10 text-white"
                                />
                              </FormControl>
                              <FormDescription className="text-white/40">
                                Enter a category to filter conversations by
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={customViewForm.control}
                          name="filters.channelType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">Channel Type (Optional)</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="e.g., email, whatsapp, sms" 
                                  {...field} 
                                  className="bg-zinc-900 border-white/10 text-white"
                                />
                              </FormControl>
                              <FormDescription className="text-white/40">
                                Filter by communication channel
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={customViewForm.control}
                          name="isDefault"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border border-white/10 p-3">
                              <div className="space-y-0.5">
                                <FormLabel className="text-white/80">Default View</FormLabel>
                                <FormDescription className="text-white/40">
                                  Make this your default view when opening conversations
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
                            disabled={customViewMutation.isPending}
                            className="bg-white text-black hover:bg-white/90"
                          >
                            {customViewMutation.isPending ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                {selectedCustomView ? "Updating..." : "Creating..."}
                              </>
                            ) : (
                              <>{selectedCustomView ? "Update View" : "Create View"}</>
                            )}
                          </Button>
                        </DialogFooter>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="flex overflow-x-auto space-x-2 py-1">
                {/* Default channels/views */}
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'all' && activeCustomView === null
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => {
                    setActiveChannel('all');
                    setActiveCustomView(null);
                  }}
                >
                  All
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'email' && activeCustomView === null
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => {
                    setActiveChannel('email');
                    setActiveCustomView(null);
                  }}
                >
                  Email
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'sms' && activeCustomView === null
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => {
                    setActiveChannel('sms');
                    setActiveCustomView(null);
                  }}
                >
                  SMS
                </button>
                <button 
                  className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 ${
                    activeChannel === 'whatsapp' && activeCustomView === null
                      ? 'bg-zinc-900 text-white/90 border border-white/10' 
                      : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                  }`}
                  onClick={() => {
                    setActiveChannel('whatsapp');
                    setActiveCustomView(null);
                  }}
                >
                  WhatsApp
                </button>
                
                {/* Custom views */}
                {customViews && customViews.length > 0 && customViews.map((view) => (
                  <div key={view.id} className="relative group">
                    <button 
                      className={`px-2.5 py-1 rounded-md text-xs font-light whitespace-nowrap transition-colors duration-200 flex items-center gap-1 ${
                        activeCustomView === view.id
                          ? 'bg-zinc-900 text-white/90 border border-white/10' 
                          : 'bg-zinc-950 text-white/40 hover:text-white/70 border border-white/5'
                      }`}
                      onClick={() => {
                        setActiveCustomView(view.id);
                        setActiveChannel('all'); // Reset channel filter when using custom view
                      }}
                    >
                      <Folder className="h-3 w-3" />
                      <span>{view.name}</span>
                    </button>
                    <div className="absolute -right-1 -top-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-4 w-4 rounded-full bg-zinc-900">
                            <MoreHorizontal className="h-2.5 w-2.5 text-white/60" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-32 p-1 bg-zinc-900 border-white/10">
                          <div className="flex flex-col space-y-1">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="justify-start h-7 px-2 text-xs font-light text-white/70 hover:text-white"
                              onClick={() => {
                                setSelectedCustomView(view);
                                customViewForm.reset({
                                  name: view.name,
                                  icon: view.icon || "folder",
                                  color: view.color || "#FFFFFF",
                                  filters: {
                                    category: view.filters?.category || "",
                                    keywords: view.filters?.keywords || [],
                                    channelType: view.filters?.channelType || "",
                                  },
                                  isDefault: view.isDefault || false,
                                  sortOrder: view.sortOrder || 0,
                                });
                                setIsCustomViewDialogOpen(true);
                              }}
                            >
                              <Edit className="h-3 w-3 mr-1.5" /> Edit
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="justify-start h-7 px-2 text-xs font-light text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${view.name}" view?`)) {
                                  deleteCustomViewMutation.mutate(view.id);
                                }
                              }}
                            >
                              <Trash2 className="h-3 w-3 mr-1.5" /> Delete
                            </Button>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                ))}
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
            
            {/* WhatsApp Accounts (shown only when WhatsApp channel is selected) */}
            {activeChannel === 'whatsapp' && (
              <div className="border-b border-white/5">
                <div className="p-3">
                  <div className="text-xs text-white/40 font-light mb-2">Connected WhatsApp Accounts</div>
                  {isLoadingWhatsappAccounts ? (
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
                  ) : whatsappAccounts && whatsappAccounts.length > 0 ? (
                    <div className="space-y-1">
                      {whatsappAccounts.map((account: WhatsappAccount) => (
                        <div 
                          key={account.id}
                          className="flex items-center justify-between p-2 rounded-md hover:bg-zinc-900 transition-colors duration-200"
                        >
                          <div className="flex items-center space-x-2">
                            <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center text-white/70 text-xs">
                              {account.displayName ? account.displayName.substring(0, 1).toUpperCase() : account.phoneNumber.substring(0, 1).toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm font-light text-white/80">
                                {account.displayName || account.phoneNumber}
                              </div>
                              <div className="text-xs text-white/40">
                                {account.connectionStatus === 'connected' ? (
                                  <span className="text-green-400/80">Connected</span>
                                ) : account.connectionStatus === 'error' ? (
                                  <div>
                                    <span className="text-red-400/80">Connection error</span>
                                    {account.error && (
                                      <div className="text-xs text-red-400/70 mt-1 max-w-[200px] truncate" title={account.error}>
                                        {account.error}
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
                                whatsappForm.reset({
                                  phoneNumber: account.phoneNumber,
                                  apiKey: account.apiKey,
                                  accountSid: account.accountSid,
                                  displayName: account.displayName || '',
                                });
                                setSelectedWhatsappAccount(account);
                                setIsWhatsappDialogOpen(true);
                              }}
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-4">
                      <p className="text-sm text-white/40 font-light">
                        No WhatsApp accounts connected yet
                      </p>
                      <button
                        onClick={() => setIsWhatsappDialogOpen(true)}
                        className="mt-2 text-xs font-light text-white/60 hover:text-white/90 underline"
                      >
                        Connect your first WhatsApp account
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
                isSending={sendMessageMutation.isPending}
                suggestedReply={suggestedReply}
                onGetSuggestion={getSuggestedReply}
                isSuggesting={suggestReplyMutation.isPending}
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