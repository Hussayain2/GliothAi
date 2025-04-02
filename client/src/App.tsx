import { Route, Switch, useLocation, Link } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { useEffect, useState } from "react";
import AIAssistant from "@/pages/AIAssistant";
import Conversations from "@/pages/Conversations";
import Forms from "@/pages/Forms";
import Tasks from "@/pages/Tasks";
import Settings from "@/pages/Settings";
import { MessageSquare, FileText, CalendarDays, Sparkles } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";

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
      setLocation("/assistant");
    }
  }, [location, setLocation]);

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground flex">
      {/* Sidebar component */}
      <Sidebar />

      {/* Main content - ChatGPT style content area */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-hidden">
          <Switch>
            <Route path="/assistant" component={AIAssistant} />
            <Route path="/conversations" component={Conversations} />
            <Route path="/forms" component={Forms} />
            <Route path="/tasks" component={Tasks} />
            <Route path="/settings" component={Settings} />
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
