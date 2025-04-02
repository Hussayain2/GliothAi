import { useState, useEffect } from "react";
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
  User,
  ExternalLink,
  Calendar,
  Mail,
  FileCheck,
  Megaphone,
  Gauge,
  Shield,
  Fingerprint,
  UserPlus,
  BarChart,
  BrainCircuit
} from "lucide-react";

export default function Landing() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans antialiased">
      {/* Modern navbar inspired by DeepSeek/OpenAI */}
      <header className="bg-black/80 backdrop-blur-xl fixed top-0 left-0 right-0 z-50 border-b border-white/5 px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <div className="font-medium tracking-tight text-lg flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-white" />
              <span className="font-semibold tracking-tighter">GLIOTH</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-white/70 hover:text-white transition-colors">How It Works</a>
            <a href="#security" className="text-sm text-white/70 hover:text-white transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/assistant">
              <Button variant="ghost" className="text-sm font-normal hidden sm:flex">Sign in</Button>
            </Link>
            <Link href="/assistant">
              <Button 
                className="text-sm bg-white hover:bg-white/90 text-black border-0 font-medium transition-all"
                size="sm"
              >
                Get started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section - Scale AI / DeepSeek style */}
      <section className="relative overflow-hidden border-b border-white/5 pt-20">
        {/* Gradient backgrounds - multiple layers for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black"></div>
        
        {/* Animated gradient orbs - similar to OpenAI */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-40 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s', animationDuration: '7s'}}></div>
          <div className="absolute left-1/4 bottom-0 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s', animationDuration: '8s'}}></div>
        </div>
        
        {/* Grid pattern overlay - subtle DeepSeek style */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxMTExMTEiIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNNjAgNjBIMFYwaDYwdjYweiIgc3Ryb2tlPSIjMjIyMjIyIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-6 relative">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1.5 mb-8 border border-white/10 rounded-full text-xs font-medium bg-white/5 text-white/90 backdrop-blur-sm shadow-sm">
              <span className="flex items-center">
                <Sparkles className="h-3.5 w-3.5 mr-2 text-blue-400" />
                <span className="font-medium tracking-wide">INTRODUCING GLIOTH AI</span>
              </span>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-center leading-[1.1] mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/80">
            The <span className="text-blue-400">intelligent interface</span><br className="hidden md:block" /> for your entire clinic
          </h1>
          
          <p className="text-lg md:text-xl text-center text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Glioth learns from your clinic's data to create a personalized 
            AI agent that streamlines operations and enhances patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/assistant">
              <Button 
                className="group w-full sm:w-auto py-6 px-8 bg-white text-black hover:bg-white/90 border-0 rounded-md shadow-lg shadow-white/5"
              >
                <span className="font-medium">Try Glioth now</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a 
              href="#features" 
              className="flex items-center justify-center w-full sm:w-auto py-6 px-8 bg-white/5 hover:bg-white/10 rounded-md text-white border border-white/10 transition-colors backdrop-blur-sm"
            >
              <span>See it in action</span>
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

      {/* Features section - Scale AI / OpenAI style */}
      <section id="features" className="py-24 border-b border-white/5 relative overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 via-purple-900/5 to-transparent opacity-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="inline-flex items-center px-3 py-1 mb-6 border border-white/10 rounded-full text-xs font-medium bg-white/5 text-white/80 backdrop-blur-sm">
              <BrainCircuit className="h-3.5 w-3.5 mr-2 text-blue-400" />
              <span>INTELLIGENT FEATURES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/90">
              One agentic interface, endless capabilities
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto font-light">
              Glioth unifies your entire clinic workflow into a single intelligent system that learns and adapts.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Agent feature - DeepSeek style card */}
            <div className="group p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mb-6 border border-blue-500/20">
                  <BrainCircuit className="h-7 w-7 text-blue-400" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 group-hover:text-blue-50 transition-colors">
                  Glioth Agent
                </h3>
                
                <p className="text-white/70 mb-6 leading-relaxed">
                  Your clinic's intelligent interface understands context, learns preferences, and adapts to your workflow. Glioth gets smarter with every interaction.
                </p>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Contextual understanding of patient history</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Adaptive learning from clinic patterns</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">HIPAA-compliant data processing</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Conversations feature - Scale AI style card */}
            <div className="group p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mb-6 border border-blue-500/20">
                  <MessageSquare className="h-7 w-7 text-blue-400" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 group-hover:text-blue-50 transition-colors">
                  Conversations
                </h3>
                
                <p className="text-white/70 mb-6 leading-relaxed">
                  Unify all communications in one interface. Glioth intelligently handles patient inquiries, staff messages, and external communications with context.
                </p>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Smart triage based on message urgency</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Automated appointment management</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Contextual reply suggestions</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Forms feature - OpenAI style card */}
            <div className="group p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mb-6 border border-blue-500/20">
                  <FileCheck className="h-7 w-7 text-blue-400" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 group-hover:text-blue-50 transition-colors">
                  Forms
                </h3>
                
                <p className="text-white/70 mb-6 leading-relaxed">
                  Eliminate paperwork with intelligent form creation and processing. Glioth automatically generates, pre-fills, and analyzes forms for your clinic.
                </p>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Intelligent invoice generation</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Dynamic patient intake forms</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Insurance verification assistance</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tasks feature - ChatGPT style card */}
            <div className="group p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mb-6 border border-blue-500/20">
                  <Calendar className="h-7 w-7 text-blue-400" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 group-hover:text-blue-50 transition-colors">
                  Tasks
                </h3>
                
                <p className="text-white/70 mb-6 leading-relaxed">
                  Intelligent task management that adapts to your clinic's unique flow. Glioth prioritizes, assigns, and tracks tasks with AI-powered efficiency.
                </p>
                
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Resource-optimized scheduling</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Automated follow-up workflows</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Zap className="h-3 w-3 text-blue-400" />
                    </div>
                    <span className="text-white/80">Treatment preparation checklists</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works section - DeepSeek style */}
      <section id="how-it-works" className="py-24 border-b border-white/5 relative overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute bottom-0 right-0 w-full h-[500px] bg-gradient-to-t from-blue-900/10 via-purple-900/5 to-transparent opacity-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="inline-flex items-center px-3 py-1 mb-6 border border-white/10 rounded-full text-xs font-medium bg-white/5 text-white/80 backdrop-blur-sm">
              <Gauge className="h-3.5 w-3.5 mr-2 text-blue-400" />
              <span>SEAMLESS EXPERIENCE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/90">
              How Glioth works
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto font-light">
              From integration to everyday use, we've designed an experience that feels natural
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Step 1 */}
            <div className="relative group">
              {/* Connection line */}
              <div className="hidden md:block absolute top-28 left-full w-full h-0.5 bg-gradient-to-r from-blue-500/30 to-transparent -translate-x-8 z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/5 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:border-blue-500/40 transition-colors">
                  <ExternalLink className="h-8 w-8 text-blue-400" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold mb-3 text-center">Connect your systems</h3>
                <p className="text-white/70 leading-relaxed text-center">
                  Glioth integrates with your existing EHR, practice management software, and communication channels through secure API connections.
                </p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="relative group">
              {/* Connection line */}
              <div className="hidden md:block absolute top-28 left-full w-full h-0.5 bg-gradient-to-r from-blue-500/30 to-transparent -translate-x-8 z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/5 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:border-blue-500/40 transition-colors">
                  <BrainCircuit className="h-8 w-8 text-blue-400" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold mb-3 text-center">AI learns your clinic</h3>
                <p className="text-white/70 leading-relaxed text-center">
                  Our advanced language models analyze your data patterns, terminology, and workflow preferences to create a personalized AI experience.
                </p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="relative group">
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/5 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:border-blue-500/40 transition-colors">
                  <MessageSquare className="h-8 w-8 text-blue-400" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold mb-3 text-center">One interface for everything</h3>
                <p className="text-white/70 leading-relaxed text-center">
                  Interact with Glioth through an intuitive chat interface that handles conversations, forms, tasks, and more — all from one unified experience.
                </p>
              </div>
            </div>
          </div>
          
          {/* Security callout - Scale AI style */}
          <div id="security" className="mt-24 pt-8">
            <div className="flex flex-col p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm relative overflow-hidden">
              {/* Subtle security pattern background */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBzdHJva2U9IiNGRkYiIHN0cm9rZS1vcGFjaXR5PSIuMiIgc3Ryb2tlLXdpZHRoPSIyIiBkPSJNMjkgMjloLTlsMTIgMTJ2LTloOXYtOUwyOSAyOXoiLz48L2c+PC9zdmc+')]"></div>
              </div>
              
              <div className="relative z-10 flex items-center justify-between flex-col md:flex-row gap-8">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/10 flex items-center justify-center border border-blue-500/20">
                    <Shield className="h-8 w-8 text-blue-400" />
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <h4 className="text-2xl font-bold">Enterprise-Grade Security</h4>
                      <div className="ml-3 px-2 py-0.5 rounded-full border border-green-500/30 bg-green-500/10 text-xs font-medium text-green-400">HIPAA Compliant</div>
                    </div>
                    <p className="text-white/70 max-w-lg">
                      Glioth is built from the ground up with security in mind. Your patient data is protected with end-to-end encryption and access controls that meet and exceed industry standards.
                    </p>
                  </div>
                </div>
                <a href="#security" className="flex items-center px-4 py-2 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <span className="font-medium text-sm mr-2">Security details</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Fingerprint className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Secure Authentication</h5>
                    <p className="text-white/60 text-sm">Multi-factor authentication and role-based access controls</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Lock className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">End-to-End Encryption</h5>
                    <p className="text-white/60 text-sm">All data is encrypted at rest and in transit with AES-256</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <BarChart className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">Continuous Monitoring</h5>
                    <p className="text-white/60 text-sm">24/7 security monitoring and regular penetration testing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section - OpenAI/DeepSeek style */}
      <section className="py-28 relative overflow-hidden">
        {/* Background shapes and gradients */}
        <div className="absolute inset-0">
          <div className="absolute left-1/3 bottom-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute right-1/3 bottom-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-3xl opacity-20"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/90">
              Ready to transform your clinic?
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto font-light">
              Join innovative healthcare providers using Glioth to streamline operations and enhance patient care.
            </p>
          </div>
          
          <div className="bg-gradient-to-b from-blue-500/10 via-blue-500/5 to-transparent p-10 rounded-3xl border border-blue-500/20 backdrop-blur-sm shadow-lg shadow-blue-500/5">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-md mb-8">
                <div className="flex items-center justify-center mb-8">
                  <div className="flex -space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-xl font-bold">M</div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-xl font-bold">D</div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-xl font-bold">S</div>
                  </div>
                  <div className="ml-4 text-sm text-white/80 font-medium">
                    <div>50+ clinics already using Glioth</div>
                    <div className="text-white/50 text-xs">Limited early access spots available</div>
                  </div>
                </div>
                
                <div className="relative mb-4">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent placeholder:text-white/40 transition-all"
                  />
                </div>
                <Button className="w-full py-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white border-0 rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-300">
                  <span className="font-medium">Get Early Access</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="text-xs text-white/50 text-center mt-4">
                  By signing up, you agree to our <a href="#" className="text-blue-400 hover:text-blue-300">Terms of Service</a> and <a href="#" className="text-blue-400 hover:text-blue-300">Privacy Policy</a>.
                </p>
              </div>
              
              {/* Testimonial */}
              <div className="max-w-2xl mx-auto bg-gradient-to-b from-white/5 to-transparent p-6 rounded-2xl border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-xl font-bold">J</div>
                  </div>
                  <div>
                    <p className="text-white/80 italic mb-3">
                      "Glioth has completely transformed how our clinic operates. Our staff saves hours each day and our patients love the seamless experience."
                    </p>
                    <div className="flex items-center">
                      <div>
                        <div className="font-medium">Dr. Jennifer Miller</div>
                        <div className="text-white/50 text-sm">Medical Director, ClearHealth Clinic</div>
                      </div>
                      <div className="ml-auto flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="h-4 w-4 fill-blue-400 text-blue-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Scale AI style */}
      <footer className="py-16 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16">
            <div className="mb-10 md:mb-0">
              <div className="flex items-center gap-2 mb-6">
                <BrainCircuit className="h-6 w-6 text-blue-400" />
                <div className="text-xl font-semibold tracking-tight">GLIOTH</div>
              </div>
              <p className="text-white/50 max-w-xs text-sm">
                The intelligent interface that simplifies clinical operations and enhances patient care.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <div>
                <h5 className="font-medium mb-4 text-sm">Platform</h5>
                <ul className="space-y-3">
                  <li><a href="#features" className="text-sm text-white/50 hover:text-white transition-colors">Features</a></li>
                  <li><a href="#how-it-works" className="text-sm text-white/50 hover:text-white transition-colors">How it works</a></li>
                  <li><a href="#security" className="text-sm text-white/50 hover:text-white transition-colors">Security</a></li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-medium mb-4 text-sm">Resources</h5>
                <ul className="space-y-3">
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Documentation</a></li>
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">API</a></li>
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Support</a></li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-medium mb-4 text-sm">Company</h5>
                <ul className="space-y-3">
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Careers</a></li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-medium mb-4 text-sm">Legal</h5>
                <ul className="space-y-3">
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Privacy</a></li>
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Terms</a></li>
                  <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">HIPAA</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
            <div className="text-sm text-white/40 mb-4 md:mb-0">
              © 2025 Glioth Health, Inc. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}