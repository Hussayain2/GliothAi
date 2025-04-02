import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("account");
  
  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-background text-foreground">
        <div className="p-4 border-b border-border/30 flex justify-between items-center">
          <h2 className="text-lg font-medium text-foreground">Settings</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <Tabs 
            defaultValue="account" 
            value={activeTab} 
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid grid-cols-4 mb-6">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="conversations">Conversations</TabsTrigger>
              <TabsTrigger value="forms">Forms</TabsTrigger>
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
            </TabsList>
            
            {/* Account Settings */}
            <TabsContent value="account">
              <div className="grid gap-6 max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>
                      Manage your account settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="email">
                        Email
                      </label>
                      <Input
                        id="email"
                        placeholder="email@example.com"
                        defaultValue="johnsmith@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="password">
                        Password
                      </label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        defaultValue="password"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline">Cancel</Button>
                    <Button>Save Changes</Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Session</CardTitle>
                    <CardDescription>
                      Manage your active session
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Last login: April 2, 2025</span>
                      </div>
                      <Button variant="destructive" size="sm" className="flex items-center gap-1.5">
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* Conversation Integrations */}
            <TabsContent value="conversations">
              <div className="grid gap-6 max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Email Integration</CardTitle>
                    <CardDescription>
                      Sync your email accounts to manage all communications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between py-2 border-b border-border/20">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Email Inboxes</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border/20">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 opacity-70" />
                        <span className="text-sm">WhatsApp</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Messenger</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* Form Integrations */}
            <TabsContent value="forms">
              <div className="grid gap-6 max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Integrations</CardTitle>
                    <CardDescription>
                      Connect payment processors for invoices and forms
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between py-2 border-b border-border/20">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Stripe</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border/20">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Square</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Clover</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* Task Integrations */}
            <TabsContent value="tasks">
              <div className="grid gap-6 max-w-2xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Calendar & Meeting Tools</CardTitle>
                    <CardDescription>
                      Sync with external calendars and communication tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between py-2 border-b border-border/20">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Google Calendar</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border/20">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Zoom</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 opacity-70" />
                        <span className="text-sm">Google Meet</span>
                      </div>
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}