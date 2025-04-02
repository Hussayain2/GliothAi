import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import AIAssistant from "@/pages/AIAssistant";

function Router() {
  const [location, setLocation] = useLocation();
  
  // Redirect to main page if at root
  useEffect(() => {
    if (location === "/") {
      setLocation("/assistant");
    }
  }, [location, setLocation]);

  return (
    <div className="h-screen overflow-hidden bg-gray-50 flex flex-col">
      <header className="h-14 border-b border-border flex items-center px-6">
        <h1 className="text-xl font-semibold text-primary">Glioth</h1>
      </header>
      
      <main className="flex-1 overflow-hidden">
        <Switch>
          <Route path="/assistant" component={AIAssistant} />
          <Route component={NotFound} />
        </Switch>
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
