import { Route, Switch, useLocation, Link } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { useEffect, useState } from "react";
import AIAssistant from "@/pages/AIAssistant";
import Conversations from "@/pages/Conversations";
import Forms from "@/pages/Forms";
import Tasks from "@/pages/Tasks";
import { MessageSquare, FileText, CalendarDays } from "lucide-react";

type AgentTab = {
  name: string;
  path: string;
  icon: React.ReactNode;
  description: string;
};

function Router() {
  const [location, setLocation] = useLocation();
  
  // Redirect to main page if at root
  useEffect(() => {
    if (location === "/") {
      setLocation("/ai-assistant");
    }
  }, [location, setLocation]);

  const agentTabs: AgentTab[] = [
    { 
      name: "AI Assistant", 
      path: "/ai-assistant", 
      icon: <MessageSquare className="h-5 w-5" />,
      description: "Your primary AI interface"
    },
    { 
      name: "Conversation Agent", 
      path: "/conversation-agent", 
      icon: <MessageSquare className="h-5 w-5" />,
      description: "Syncs all emails, messages and chats in one place"
    },
    { 
      name: "Form Agent", 
      path: "/form-agent", 
      icon: <FileText className="h-5 w-5" />,
      description: "Editable templates for forms and invoices"
    },
    { 
      name: "Task Agent", 
      path: "/task-agent", 
      icon: <CalendarDays className="h-5 w-5" />,
      description: "Manage appointments and to-dos"
    }
  ];

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-border flex flex-col">
        <div className="h-14 border-b border-border flex items-center px-6">
          <h1 className="text-xl font-semibold text-primary">Glioth</h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {agentTabs.map((tab) => (
            <div key={tab.path}>
              <Link 
                href={tab.path}
                className={`flex items-center gap-3 p-3 rounded-md transition-colors hover:bg-muted ${location === tab.path ? 'bg-primary/10 text-primary' : ''}`}
              >
                {tab.icon}
                <div className="flex-1">
                  <div className="font-medium">{tab.name}</div>
                  <div className="text-xs text-muted-foreground">{tab.description}</div>
                </div>
              </Link>
            </div>
          ))}
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="p-2 rounded-md flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              JS
            </div>
            <div>
              <div className="font-medium">John Smith</div>
              <div className="text-xs text-muted-foreground">Admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-hidden">
          <Switch>
            <Route path="/ai-assistant" component={AIAssistant} />
            <Route path="/conversation-agent" component={Conversations} />
            <Route path="/form-agent" component={Forms} />
            <Route path="/task-agent" component={Tasks} />
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <>
      <Router />
      <Toaster />
    </>
  );
}

export default App;
