import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  MessageSquare, 
  FileText, 
  CalendarDays, 
  Sparkles,
  BrainCircuit,
  Clock,
  Users,
  BarChart,
  Shield,
  FileCheck,
  File,
  ChevronLeft,
  ChevronRight,
  Calendar
} from "lucide-react";

export default function Landing() {
  const [activeBenefit, setActiveBenefit] = useState<string>('workflow');
  
  return (
    <div className="landing-page bg-black text-white min-h-screen">
      {/* Hero section */}
      <section className="relative pt-20 pb-24 overflow-hidden bg-black border-b border-white/5 min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-light mb-6 text-white">
              Meet Glioth
            </h1>
            <p className="text-xl text-white/70 mb-8">
              The AI interface for clinical operations
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild className="rounded-full px-6">
                <Link href="/assistant">
                  Try Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 border-t border-white/5 bg-zinc-950">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/50 text-sm">
            © 2025 Glioth Health. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}