import { Route, Switch, useLocation, Link } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { useEffect, useState } from "react";
import AIAssistant from "@/pages/AIAssistant";
import Conversations from "@/pages/Conversations";
import Forms from "@/pages/Forms";
import Tasks from "@/pages/Tasks";
import Settings from "@/pages/Settings";
import Landing from "@/pages/Landing";
import AuthPage from "@/pages/auth-page";
import { MessageSquare, FileText, CalendarDays, Sparkles } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import { AuthProvider } from "@/context/AuthContext";
import { AppProvider } from "@/context/AppContext";
import { ProtectedRoute } from "@/lib/protected-route";

type AgentTab = {
  name: string;
  path: string;
  icon: React.ReactNode;
  description: string;
};

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/auth" component={AuthPage} />
      <Route path="/landing" component={Landing} />
      
      {/* Default route - redirects to app home */}
      <Route path="/">
        <AppLayout />
      </Route>
      
      {/* 404 fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

// Layout for authenticated app routes
function AppLayout() {
  return (
    <div className="h-screen overflow-hidden bg-black text-white flex">
      {/* Sidebar component */}
      <Sidebar />

      {/* Main content - ChatGPT style content area */}
      <main className="flex-1 overflow-hidden flex flex-col bg-black">
        <div className="flex-1 overflow-hidden">
          <Switch>
            <ProtectedRoute path="/" component={AIAssistant} />
            <ProtectedRoute path="/assistant" component={AIAssistant} />
            <ProtectedRoute path="/conversations" component={Conversations} />
            <ProtectedRoute path="/forms" component={Forms} />
            <ProtectedRoute path="/tasks" component={Tasks} />
            <ProtectedRoute path="/settings" component={Settings} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router />
        <Toaster />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
