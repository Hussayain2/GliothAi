import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Loader2, Plus, RefreshCw, Trash2, ExternalLink, Mail, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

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

type EmailAccountFormValues = z.infer<typeof emailAccountSchema>;

// Define EmailAccount type
interface EmailAccount {
  id: number;
  email: string;
  host: string;
  port: number;
  username: string;
  displayName?: string;
  useSSL: boolean;
  active: boolean;
  connectionStatus: string;
  error?: string;
  lastSyncTime?: string;
  createdAt: string;
  updatedAt: string;
}

export default function EmailAccounts() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<EmailAccount | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch email accounts
  const { data: accounts, isLoading } = useQuery({
    queryKey: ['/api/email-accounts'],
    queryFn: async () => {
      const res = await apiRequest('GET', '/api/email-accounts');
      if (!res.ok) throw new Error('Failed to fetch email accounts');
      return await res.json();
    }
  });

  // Add email account
  const addAccountMutation = useMutation({
    mutationFn: async (data: EmailAccountFormValues) => {
      const res = await apiRequest('POST', '/api/email-accounts', data);
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to add email account');
      }
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
      setIsAddDialogOpen(false);
      toast({
        title: "Email account added",
        description: "Your email account has been added successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Failed to add email account",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Delete email account
  const deleteAccountMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest('DELETE', `/api/email-accounts/${id}`);
      if (!res.ok) throw new Error('Failed to delete email account');
      return id;
    },
    onSuccess: (id) => {
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
      toast({
        title: "Email account deleted",
        description: "The email account has been removed.",
      });
    },
    onError: (error) => {
      toast({
        title: "Failed to delete account",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Test email connection
  const testConnectionMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest('POST', `/api/email-accounts/${id}/test`);
      if (!res.ok) throw new Error('Failed to test connection');
      return await res.json();
    },
    onSuccess: (data, id) => {
      if (data.success) {
        toast({
          title: "Connection successful",
          description: "Successfully connected to the email server.",
        });
      } else {
        toast({
          title: "Connection failed",
          description: "Could not connect to the email server. Please check your credentials.",
          variant: "destructive",
        });
      }
      queryClient.invalidateQueries({ queryKey: ['/api/email-accounts'] });
    },
    onError: (error) => {
      toast({
        title: "Connection test failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Import emails
  const importEmailsMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest('POST', `/api/email-accounts/${id}/import`);
      if (!res.ok) throw new Error('Failed to import emails');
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
      toast({
        title: "Failed to import emails",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Setup form for adding new account
  const form = useForm<EmailAccountFormValues>({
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

  // Handle form submission
  const onSubmit = (data: EmailAccountFormValues) => {
    addAccountMutation.mutate(data);
  };

  // Function to get connection status badge
  const getConnectionStatusBadge = (status: string) => {
    switch (status) {
      case 'connected':
        return <Badge className="bg-green-500"><Check className="h-3 w-3 mr-1" /> Connected</Badge>;
      case 'connecting':
        return <Badge className="bg-yellow-500"><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Connecting</Badge>;
      case 'error':
        return <Badge className="bg-red-500"><X className="h-3 w-3 mr-1" /> Error</Badge>;
      default:
        return <Badge className="bg-slate-500">Disconnected</Badge>;
    }
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Email Accounts</h1>
          <p className="text-muted-foreground mt-1">
            Manage your email accounts for importing conversations
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Email Account
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Email Account</DialogTitle>
              <DialogDescription>
                Connect your email account to import conversations. We use IMAP to access your emails.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="displayName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display Name (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Work Email" {...field} />
                      </FormControl>
                      <FormDescription>
                        A friendly name to identify this account
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="host"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>IMAP Host</FormLabel>
                        <FormControl>
                          <Input placeholder="imap.example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="port"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Port</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormDescription>
                        Usually your full email address
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormDescription>
                        For Gmail, you may need an app password
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="useSSL"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                      <div className="space-y-0.5">
                        <FormLabel>Use SSL</FormLabel>
                        <FormDescription>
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
                  <Button type="submit" disabled={addAccountMutation.isPending}>
                    {addAccountMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Adding...
                      </>
                    ) : (
                      <>Add Account</>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : accounts && accounts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account: EmailAccount) => (
            <Card key={account.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Avatar className="h-12 w-12 mb-2">
                    <AvatarFallback className="bg-primary text-white">
                      <Mail />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex space-x-1">
                    {getConnectionStatusBadge(account.connectionStatus)}
                  </div>
                </div>
                <CardTitle className="truncate">{account.displayName || account.email}</CardTitle>
                <CardDescription className="truncate">{account.email}</CardDescription>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-muted-foreground">Host:</div>
                  <div>{account.host}:{account.port}</div>
                  
                  <div className="text-muted-foreground">Username:</div>
                  <div className="truncate">{account.username}</div>
                  
                  <div className="text-muted-foreground">SSL:</div>
                  <div>{account.useSSL ? 'Enabled' : 'Disabled'}</div>
                  
                  <div className="text-muted-foreground">Status:</div>
                  <div className="truncate">{account.connectionStatus}</div>
                </div>
                
                {account.error && (
                  <Alert variant="destructive" className="mt-3 py-2">
                    <AlertTitle className="text-xs">Connection Error</AlertTitle>
                    <AlertDescription className="text-xs">
                      {account.error}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <Separator />
              <CardFooter className="pt-4 pb-4 flex justify-between">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => testConnectionMutation.mutate(account.id)}
                  disabled={testConnectionMutation.isPending}
                >
                  {testConnectionMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4 mr-1" />
                      Test
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => importEmailsMutation.mutate(account.id)}
                  disabled={importEmailsMutation.isPending || account.connectionStatus !== 'connected'}
                >
                  {importEmailsMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Import
                    </>
                  )}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteAccountMutation.mutate(account.id)}
                  disabled={deleteAccountMutation.isPending}
                >
                  {deleteAccountMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="w-full">
          <CardHeader>
            <CardTitle>No Email Accounts</CardTitle>
            <CardDescription>
              You haven't added any email accounts yet. Add an account to import email conversations.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Email Account
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}