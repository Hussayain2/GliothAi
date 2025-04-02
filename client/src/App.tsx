import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Sidebar from "./components/layout/Sidebar";
import TabNavigation from "./components/layout/TabNavigation";
import Assistant from "./pages/Assistant";
import Conversations from "./pages/Conversations";
import Forms from "./pages/Forms";
import Tasks from "./pages/Tasks";
import { useEffect } from "react";

function Router() {
  const [location, setLocation] = useLocation();
  
  // Redirect to Assistant page if at root
  useEffect(() => {
    if (location === "/") {
      setLocation("/assistant");
    }
  }, [location, setLocation]);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <TabNavigation />
        
        <div className="flex-1 overflow-y-auto">
          <Switch>
            <Route path="/assistant" component={Assistant} />
            <Route path="/conversations" component={Conversations} />
            <Route path="/forms" component={Forms} />
            <Route path="/tasks" component={Tasks} />
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
