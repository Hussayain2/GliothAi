import { Route, Switch, useLocation, Link } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { useEffect, useState } from "react";
import AIAssistant from "@/pages/AIAssistant";
import Conversations from "@/pages/Conversations";
import Forms from "@/pages/Forms";
import Tasks from "@/pages/Tasks";
import Settings from "@/pages/Settings";
import EmailAccounts from "@/pages/EmailAccounts";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import SignUp from "@/pages/SignUp";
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
  
  // Check if we're on a landing/marketing page, auth page, or an app page
  const isAppPage = !["/", "/landing", "/login", "/signup"].includes(location);
  const isAuthPage = ["/login", "/signup"].includes(location);

  return (
    <>
      {isAppPage ? (
        // App layout with sidebar for authenticated pages
        <div className="h-screen overflow-hidden bg-black text-white flex">
          {/* Sidebar component */}
          <Sidebar />

          {/* Main content - ChatGPT style content area */}
          <main className="flex-1 overflow-hidden flex flex-col bg-black">
            <div className="flex-1 overflow-hidden">
              <Switch>
                <Route path="/assistant" component={AIAssistant} />
                <Route path="/conversations" component={Conversations} />
                <Route path="/forms" component={Forms} />
                <Route path="/tasks" component={Tasks} />
                <Route path="/settings" component={Settings} />
                <Route path="/email-accounts" component={EmailAccounts} />
                <Route component={NotFound} />
              </Switch>
            </div>
          </main>
        </div>
      ) : isAuthPage ? (
        // Auth page layout (no sidebar)
        <Switch>
          <Route path="/login" component={Login} />
          <Route path="/signup" component={SignUp} />
        </Switch>
      ) : (
        // Landing page layout (no sidebar)
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/landing" component={Landing} />
        </Switch>
      )}
    </>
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
