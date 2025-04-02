import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, FileText, CalendarDays, Sparkles } from "lucide-react";

export default function Landing() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Minimal navbar */}
      <header className="border-b border-border/30 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-medium">Glioth</div>
          <div className="flex items-center gap-4">
            <Link href="/assistant">
              <Button variant="ghost" className="text-sm">Sign in</Button>
            </Link>
            <Link href="/assistant">
              <Button variant="secondary" className="text-sm">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="flex-1 flex flex-col">
        <div className="max-w-5xl mx-auto pt-16 pb-20 px-6 text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-6xl font-medium tracking-tight max-w-3xl">
            Your clinic's intelligent interface
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Glioth is an agentic AI platform that learns from your clinic's data to provide personalized, contextual assistance across all your operations.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/assistant">
              <Button className="group" size="lg">
                Try Glioth now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Gradient glow effect */}
        <div className="relative w-full max-w-lg mx-auto h-72 mb-8">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[10%] w-56 h-56 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
        </div>

        {/* Features section */}
        <div className="max-w-6xl mx-auto px-6 pb-24">
          <h2 className="text-2xl font-medium text-center mb-12">Holistic approach to clinic management</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Agent feature */}
            <div className="p-6 rounded-xl flex flex-col border border-border/40 bg-card/30 hover:bg-card/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary/80" />
                </div>
                <h3 className="text-xl font-medium">Glioth Agent</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                The core AI that understands your clinic's unique workflows, patients, and staff. Glioth learns continuously from your data to provide increasingly personalized responses and actions.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Contextual understanding of patient history and staff preferences</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Proactive suggestions based on patterns in your clinic's workflow</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>HIPAA-compliant data processing with privacy by design</span>
                </li>
              </ul>
            </div>

            {/* Conversations feature */}
            <div className="p-6 rounded-xl flex flex-col border border-border/40 bg-card/30 hover:bg-card/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-primary/80" />
                </div>
                <h3 className="text-xl font-medium">Conversations</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Streamline all clinic communications through a unified interface. Glioth manages patient inquiries, staff messages, and external communications seamlessly.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Intelligent triage of patient messages based on urgency</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Automated appointment confirmations and reminders</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Contextual responses that incorporate patient history</span>
                </li>
              </ul>
            </div>

            {/* Forms feature */}
            <div className="p-6 rounded-xl flex flex-col border border-border/40 bg-card/30 hover:bg-card/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary/80" />
                </div>
                <h3 className="text-xl font-medium">Forms</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Digitize and streamline all paperwork with intelligent form creation, management, and processing. Say goodbye to repetitive data entry.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Smart invoice generation with integrated payment processing</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Patient intake forms with pre-filled information</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Insurance verification and claims processing assistance</span>
                </li>
              </ul>
            </div>

            {/* Tasks feature */}
            <div className="p-6 rounded-xl flex flex-col border border-border/40 bg-card/30 hover:bg-card/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <CalendarDays className="h-5 w-5 text-primary/80" />
                </div>
                <h3 className="text-xl font-medium">Tasks</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Intelligent task management that adapts to your clinic's workflow. Prioritize, assign, and track tasks with AI-powered assistance.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Smart scheduling that optimizes staff resources</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Automated follow-ups for missed appointments</span>
                </li>
                <li className="flex items-start">
                  <div className="mr-2 mt-0.5">•</div>
                  <span>Procedure and treatment preparation checklists</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section className="py-16 border-t border-border/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-medium text-center mb-12">How Glioth works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-lg font-medium">1</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Connect your systems</h3>
              <p className="text-sm text-muted-foreground">
                Glioth integrates with your existing EHR, practice management software, and communication channels.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-lg font-medium">2</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Glioth learns your clinic</h3>
              <p className="text-sm text-muted-foreground">
                Our AI analyzes your data and workflows to understand your clinic's unique practices and patient needs.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-lg font-medium">3</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Start using your AI interface</h3>
              <p className="text-sm text-muted-foreground">
                Interact with Glioth through a simple chat interface that handles all your clinic needs in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 border-t border-border/30">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-medium mb-4">Ready to transform your clinic?</h2>
          <p className="text-muted-foreground mb-8">
            Join the clinics using Glioth to streamline their operations and improve patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2 rounded-md border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <Button className="bg-primary">Request early access</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/30">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-sm text-muted-foreground mb-4 sm:mb-0">
            © 2025 Glioth. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}