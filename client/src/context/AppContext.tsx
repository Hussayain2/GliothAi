import { createContext, useState, useEffect, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { User, Conversation, Form, Task } from "@shared/schema";

interface AppContextType {
  currentUser: User | null;
  isLoading: boolean;
  error: Error | null;
  activeConversation: Conversation | null;
  setActiveConversation: (conversation: Conversation | null) => void;
}

export const AppContext = createContext<AppContextType>({
  currentUser: null,
  isLoading: false,
  error: null,
  activeConversation: null,
  setActiveConversation: () => {}
});

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  
  // Query current user - in a real app, this would use a session endpoint
  const { data: user, isLoading, error } = useQuery<User>({
    queryKey: ['/api/users/1'], // Using user ID 1 for demo
  });
  
  return (
    <AppContext.Provider 
      value={{
        currentUser: user || null,
        isLoading,
        error: error as Error | null,
        activeConversation,
        setActiveConversation
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
