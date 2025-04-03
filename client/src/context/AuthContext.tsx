import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { User } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: false,
  error: null,
  login: async () => {},
  logout: async () => {},
  isAuthenticated: false
});

export const useAuth = () => useContext(AuthContext);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Load current user session on initial render
  const { 
    data: userData, 
    isLoading: isUserLoading,
    error: userError,
    refetch: refetchUser
  } = useQuery<User>({
    queryKey: ['/api/auth/me'],
    refetchOnWindowFocus: false,
    refetchInterval: false,
    staleTime: Infinity,
  });
  
  // Create a properly typed user state that is null when no data exists
  const [user, setUser] = useState<User | null>(null);
  
  // Update user and authentication state when userData changes
  useEffect(() => {
    if (userData) {
      setUser(userData);
      setIsAuthenticated(true);
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, [userData]);
  
  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async ({ username, password }: { username: string, password: string }) => {
      const response = await apiRequest('POST', '/api/auth/login', { username, password });
      if (!response.ok) {
        throw new Error('Login failed');
      }
      return await response.json();
    },
    onSuccess: () => {
      refetchUser();
      toast({
        title: "Logged in successfully",
        description: "Welcome back!",
      });
    },
    onError: (error) => {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "An error occurred during login",
        variant: "destructive",
      });
    }
  });
  
  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/auth/logout', {});
      if (!response.ok) {
        throw new Error('Logout failed');
      }
      return await response.json();
    },
    onSuccess: () => {
      queryClient.clear();
      setIsAuthenticated(false);
      toast({
        title: "Logged out successfully",
      });
    }
  });
  
  // Login function
  const login = async (username: string, password: string) => {
    await loginMutation.mutateAsync({ username, password });
  };
  
  // Logout function
  const logout = async () => {
    await logoutMutation.mutateAsync();
  };
  
  // For testing: Auto-login as johnsmith if no user data is set
  useEffect(() => {
    if (!userData && !isUserLoading && !loginMutation.isPending) {
      login("johnsmith", "password123");
    }
  }, [userData, isUserLoading]);
  
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading: isUserLoading || loginMutation.isPending || logoutMutation.isPending,
        error: userError as Error || null,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}