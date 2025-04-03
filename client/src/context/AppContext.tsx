import { createContext, useState, ReactNode } from "react";
import { Conversation } from "@shared/schema";
import { useAuth } from "./AuthContext";

interface AppContextType {
  activeConversation: Conversation | null;
  setActiveConversation: (conversation: Conversation | null) => void;
}

export const AppContext = createContext<AppContextType>({
  activeConversation: null,
  setActiveConversation: () => {}
});

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  
  // We now get user info from AuthContext
  
  return (
    <AppContext.Provider 
      value={{
        activeConversation,
        setActiveConversation
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
