import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Eye, EyeOff } from "lucide-react";
import HolographicBlocks from "@/components/effects/HolographicBlocks";

// Form validation schema
const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showHolographicBlocks, setShowHolographicBlocks] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Initialize form
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    }
  });

  // Effect to redirect after successful login animation
  useEffect(() => {
    if (loginSuccess) {
      const timer = setTimeout(() => {
        setLocation("/assistant");
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [loginSuccess, setLocation]);

  // Form submission handler
  const onSubmit = async (values: LoginFormValues) => {
    setIsSubmitting(true);
    
    try {
      // Extract username from email, matching the signup flow
      const username = values.email.split('@')[0];
      
      const response = await apiRequest("POST", "/api/auth/login", {
        username: username, // Use the extracted username
        password: values.password,
      });
      
      if (response.ok) {
        toast({
          title: "Welcome back",
          description: "Login successful",
        });
        // Show holographic blocks animation and set login success
        setShowHolographicBlocks(true);
        setLoginSuccess(true);
      } else {
        toast({
          title: "Login failed",
          description: "Invalid email or password",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Something went wrong",
        description: "There was an error signing in. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans antialiased relative overflow-hidden">
      {/* Holographic blocks animation */}
      {showHolographicBlocks && (
        <div className="absolute inset-0 z-10">
          <HolographicBlocks animate={true} blockCount={30} color="#ffffff" />
        </div>
      )}
      
      {/* Header with logo */}
      <header className="bg-black/80 backdrop-blur-xl border-b border-white/5 px-4 py-3 relative z-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <span className="text-2xl glioth-logo">Glioth</span>
            </div>
          </Link>
        </div>
      </header>

      {/* Login form container */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 relative z-20">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-light mb-2">Sign in to Glioth</h1>
            <p className="text-white/60 text-sm">Access your clinic's integrated AI interface</p>
          </div>

          <div className="bg-zinc-950 border border-white/10 rounded-lg p-6 shadow-lg">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70">Email</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="Enter your email" 
                          className="bg-zinc-900 border-white/5 text-white/80"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70">Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input 
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password" 
                            className="bg-zinc-900 border-white/5 text-white/80 pr-10"
                            {...field} 
                          />
                          <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60"
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-white text-black hover:bg-white/90 border-0 mt-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Signing in..." : "Sign in"}
                </Button>
              </form>
            </Form>

            <div className="mt-6 text-center text-sm text-white/60">
              Don't have an account?{" "}
              <Link href="/signup">
                <span className="text-white hover:underline cursor-pointer">Create an account</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}