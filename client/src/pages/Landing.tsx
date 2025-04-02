import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  MessageSquare, 
  FileText, 
  CalendarDays, 
  Sparkles,
  ChevronRight,
  PlusCircle,
  Star,
  Zap,
  Lock,
  User
} from "lucide-react";

export default function Landing() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans antialiased">
      {/* Minimal navbar */}
      <header className="bg-black/70 backdrop-blur-lg sticky top-0 z-50 border-b border-white/10 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <div className="text-xl font-semibold tracking-tight">GLIOTH</div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-white/70 hover:text-white transition-colors">How It Works</a>
            <Link href="/assistant">
              <Button variant="ghost" className="text-sm">Sign in</Button>
            </Link>
            <Link href="/assistant">
              <Button 
                className="text-sm bg-white text-black border-0 hover:bg-white/90 transition-all"
                size="sm"
              >
                Get started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black to-zinc-900"></div>
        
        {/* Radial gradient */}
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl opacity-30"></div>
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxMTExMTEiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNNjAgNjBIMFYwaDYwdjYweiIgc3Ryb2tlPSIjMjIyMjIyIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="max-w-5xl mx-auto pt-28 pb-24 px-6 relative">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 mb-6 border border-white/10 rounded-full text-xs font-medium bg-white/5 text-white/80">
              <span className="flex items-center">
                <Sparkles className="h-3 w-3 mr-1.5 text-primary" />
                Introducing Glioth AI
              </span>
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-center leading-tight mb-8">
            A <span className="text-primary">single interface</span> for your entire clinic
          </h1>
          
          <p className="text-xl md:text-2xl text-center text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
            Glioth learns from your clinic's data to create a personalized 
            AI experience that streamlines operations and enhances patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/assistant">
              <Button 
                className="group w-full sm:w-auto py-6 px-8 bg-white text-black hover:bg-white/90 border-0"
              >
                <span className="font-medium">Try Glioth now</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a 
              href="#features" 
              className="flex items-center justify-center w-full sm:w-auto py-6 px-8 bg-white/5 hover:bg-white/10 rounded-md text-white border border-white/10 transition-colors"
            >
              Learn more
            </a>
          </div>
        </div>
        
        {/* Console UI preview */}
        <div className="relative max-w-6xl mx-auto px-6 pb-16">
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 bg-zinc-900">
            <div className="h-10 bg-black/30 border-b border-white/10 flex items-center px-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-white/10"></div>
                <div className="w-3 h-3 rounded-full bg-white/10"></div>
                <div className="w-3 h-3 rounded-full bg-white/10"></div>
              </div>
            </div>
            <div className="grid grid-cols-6">
              <div className="col-span-1 border-r border-white/10 p-4">
                <div className="py-2 px-3 rounded-md bg-white/5 text-sm font-medium mb-4">Assistant</div>
                <div className="py-2 px-3 text-sm text-white/60 hover:bg-white/5 rounded-md transition-colors">Conversations</div>
                <div className="py-2 px-3 text-sm text-white/60 hover:bg-white/5 rounded-md transition-colors">Forms</div>
                <div className="py-2 px-3 text-sm text-white/60 hover:bg-white/5 rounded-md transition-colors">Tasks</div>
              </div>
              <div className="col-span-5 p-6">
                <div className="mb-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium">G</div>
                    <div className="flex-1">
                      <div className="max-w-3xl p-4 bg-white/5 rounded-xl rounded-tl-none text-white/90">
                        <p className="leading-relaxed">Hello! I'm Glioth, your clinic's AI assistant. I've prepared a few things for you today:</p>
                        <ul className="mt-2 space-y-1.5">
                          <li className="flex items-start">
                            <ChevronRight className="h-4 w-4 mr-1 mt-0.5 text-primary/70" />
                            <span>You have 2 new patient messages requiring urgent attention</span>
                          </li>
                          <li className="flex items-start">
                            <ChevronRight className="h-4 w-4 mr-1 mt-0.5 text-primary/70" />
                            <span>3 insurance forms need verification before the end of day</span>
                          </li>
                          <li className="flex items-start">
                            <ChevronRight className="h-4 w-4 mr-1 mt-0.5 text-primary/70" />
                            <span>Dr. Johnson's schedule has 2 conflicts that need resolution</span>
                          </li>
                        </ul>
                        <p className="mt-3">How would you like me to help today?</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Message Glioth..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-1 focus:ring-primary/50 placeholder:text-white/40"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
                    <PlusCircle className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section id="features" className="py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">One AI interface, endless capabilities</h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Glioth simplifies your clinic operations with a holistic approach to productivity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Agent feature */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Glioth Agent</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Your clinic's intelligent interface that understands context, learns preferences, and adapts to your unique workflow. Glioth gets smarter with every interaction.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Contextual understanding of patient history</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Adaptive learning from clinic patterns</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">HIPAA-compliant data processing</span>
                </li>
              </ul>
            </div>

            {/* Conversations feature */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Conversations</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Unify all communications in one interface. Glioth intelligently handles patient inquiries, staff messages, and external communications with context-aware responses.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Smart triage based on message urgency</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Automated appointment management</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Contextual reply suggestions</span>
                </li>
              </ul>
            </div>

            {/* Forms feature */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Forms</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Eliminate paperwork with intelligent form creation and processing. Glioth automatically generates, pre-fills, and analyzes forms based on your clinic's needs.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Intelligent invoice generation</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Dynamic patient intake forms</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Insurance verification assistance</span>
                </li>
              </ul>
            </div>

            {/* Tasks feature */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <CalendarDays className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Tasks</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Intelligent task management that adapts to your clinic's unique flow. Glioth prioritizes, assigns, and tracks tasks with AI-powered efficiency.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Resource-optimized scheduling</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Automated follow-up workflows</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-white/80">Treatment preparation checklists</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section id="how-it-works" className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">How Glioth works</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              A seamless experience from integration to everyday use
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                <span className="text-xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Connect your systems</h3>
              <p className="text-white/70 leading-relaxed">
                Glioth integrates with your existing EHR, practice management software, and communication channels through secure API connections.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                <span className="text-xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">AI learns your clinic</h3>
              <p className="text-white/70 leading-relaxed">
                Our advanced language models analyze your data patterns, terminology, and workflow preferences to create a personalized AI experience.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">One interface for everything</h3>
              <p className="text-white/70 leading-relaxed">
                Interact with Glioth through an intuitive chat interface that handles conversations, forms, tasks, and more — all from one unified experience.
              </p>
            </div>
          </div>
          
          {/* Security callout */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/5 rounded-2xl p-6 border border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Lock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold">Enterprise-grade security</h4>
                  <p className="text-white/70">HIPAA-compliant with end-to-end encryption</p>
                </div>
              </div>
              <Button variant="outline" className="border-white/20 hover:bg-white/10">
                Learn about our security
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to transform your clinic?</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Join innovative healthcare providers already using Glioth to streamline operations and enhance patient care.
            </p>
          </div>
          
          <div className="bg-gradient-to-t from-primary/10 to-transparent p-8 rounded-2xl border border-primary/20">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-md">
                <div className="relative mb-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-1 focus:border-primary/50 focus:ring-primary/50 placeholder:text-white/40"
                  />
                </div>
                <Button className="w-full py-6 bg-white hover:bg-white/90 text-black border-0">
                  <span className="font-medium">Request early access</span>
                </Button>
                <p className="text-xs text-white/50 text-center mt-3">
                  By signing up, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div className="text-xl font-semibold tracking-tight mb-6 md:mb-0">GLIOTH</div>
            <div className="flex flex-wrap gap-x-8 gap-y-4 justify-center">
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Features</a>
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Security</a>
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Pricing</a>
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Contact</a>
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">Terms</a>
            </div>
          </div>
          <div className="text-sm text-center text-white/50">
            © 2025 Glioth. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}