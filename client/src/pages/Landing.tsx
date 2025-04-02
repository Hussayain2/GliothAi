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
            <div>
              <span className="text-xl font-medium tracking-tight text-white ai-logo">Glioth</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-white/70 hover:text-white transition-colors">How It Works</a>
            <a href="#security" className="text-sm text-white/70 hover:text-white transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/assistant">
              <Button variant="ghost" className="text-sm font-normal hidden sm:flex text-white/70 hover:text-white">Sign in</Button>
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

      {/* Hero section - ChatGPT/Scale AI inspired */}
      <section className="relative overflow-hidden border-b border-white/5 pt-20 bg-black">
        {/* Holographic clinical care visualization - Scale AI inspired */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Holographic timeline grid */}
          <div className="absolute inset-0 opacity-3">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(0deg, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}></div>
          </div>
          
          {/* Light star vectors */}
          <div className="absolute top-40 left-1/4 opacity-5">
            <svg width="240" height="240" viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
              <g className="shimmer-effect">
                {/* Star rays */}
                <line x1="120" y1="20" x2="120" y2="220" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                <line x1="20" y1="120" x2="220" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                <line x1="45" y1="45" x2="195" y2="195" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="195" y1="45" x2="45" y2="195" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                
                {/* Flare circles */}
                <circle cx="120" cy="120" r="8" fill="rgba(255,255,255,0.5)" className="pulse-animation" />
                <circle cx="120" cy="120" r="30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" className="pulse-animation" style={{animationDelay: '1s'}} />
                <circle cx="120" cy="120" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.3" className="pulse-animation" style={{animationDelay: '2s'}} />
              </g>
            </svg>
          </div>
          
          <div className="absolute bottom-60 right-1/4 opacity-5">
            <svg width="160" height="160" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
              <g className="shimmer-effect">
                {/* Star rays */}
                <line x1="80" y1="20" x2="80" y2="140" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="20" y1="80" x2="140" y2="80" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="35" y1="35" x2="125" y2="125" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                <line x1="125" y1="35" x2="35" y2="125" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                
                {/* Flare circle */}
                <circle cx="80" cy="80" r="5" fill="rgba(255,255,255,0.4)" className="pulse-animation" />
                <circle cx="80" cy="80" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" className="pulse-animation" style={{animationDelay: '0.5s'}} />
              </g>
            </svg>
          </div>

          {/* Vertical timeline markers */}
          <div className="absolute left-1/3 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
          <div className="absolute right-1/3 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
          
          {/* Circular patient indicators */}
          <div className="absolute left-[20%] top-52 float-animation" style={{animationDuration: '20s'}}>
            <svg width="160" height="160" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.15">
                {/* Patient data node */}
                <circle cx="80" cy="80" r="3" fill="white" className="pulse-animation" />
                
                {/* Data points */}
                <circle cx="50" cy="50" r="1.5" fill="white" className="pulse-animation" style={{animationDelay: '1s'}} />
                <circle cx="110" cy="50" r="1.5" fill="white" className="pulse-animation" style={{animationDelay: '2s'}} />
                <circle cx="50" cy="110" r="1.5" fill="white" className="pulse-animation" style={{animationDelay: '3s'}} />
                <circle cx="110" cy="110" r="1.5" fill="white" className="pulse-animation" style={{animationDelay: '4s'}} />
                
                {/* Vital sign wavy line visualization */}
                <path
                  d="M30,80 Q40,70 50,80 T70,80 T80,60 T90,80 T110,80 T130,80"
                  fill="none"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="0.5"
                  className="dash-line"
                />
                
                {/* Connection lines to health indicators */}
                <line x1="80" y1="80" x2="50" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                <line x1="80" y1="80" x2="110" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                <line x1="80" y1="80" x2="50" y2="110" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                <line x1="80" y1="80" x2="110" y2="110" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                
                {/* Care timeline circular indicator */}
                <circle cx="80" cy="80" r="35" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" strokeDasharray="2,4" className="spin-animation" style={{animationDuration: '30s'}} />
              </g>
            </svg>
          </div>
          
          {/* Holographic care calendar */}
          <div className="absolute right-1/4 top-40 wave-animation" style={{animationDuration: '25s'}}>
            <svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.2">
                {/* Calendar frame */}
                <rect x="40" y="40" width="100" height="100" rx="3" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                
                {/* Calendar grid */}
                <line x1="40" y1="60" x2="140" y2="60" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
                <line x1="73" y1="40" x2="73" y2="140" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="106" y1="40" x2="106" y2="140" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="40" y1="80" x2="140" y2="80" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="40" y1="100" x2="140" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="40" y1="120" x2="140" y2="120" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                
                {/* Appointment indicators */}
                <rect x="50" y="70" width="15" height="5" rx="1" fill="rgba(255,255,255,0.5)" className="pulse-animation" />
                <rect x="83" y="90" width="15" height="5" rx="1" fill="rgba(255,255,255,0.5)" className="pulse-animation" style={{animationDelay: '1s'}} />
                <rect x="116" y="110" width="15" height="5" rx="1" fill="rgba(255,255,255,0.5)" className="pulse-animation" style={{animationDelay: '2s'}} />
              </g>
            </svg>
          </div>
          
          {/* Patient care flow visualization */}
          <div className="absolute left-1/2 bottom-40 float-animation" style={{animationDuration: '18s'}}>
            <svg width="220" height="140" viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.15">
                {/* Patient icons */}
                <circle cx="30" cy="70" r="5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
                <circle cx="190" cy="70" r="5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
                
                {/* Care pathway flow */}
                <path 
                  d="M40,70 C60,20 80,120 100,70 C120,20 140,120 160,70 C180,20 200,120 180,70" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.3)" 
                  strokeWidth="0.5"
                  className="dash-line"
                  style={{animationDuration: '35s'}}
                />
                
                {/* Treatment nodes */}
                <circle cx="70" cy="45" r="2" fill="white" className="pulse-animation" />
                <circle cx="100" cy="70" r="2" fill="white" className="pulse-animation" style={{animationDelay: '1s'}} />
                <circle cx="130" cy="45" r="2" fill="white" className="pulse-animation" style={{animationDelay: '2s'}} />
                <circle cx="160" cy="70" r="2" fill="white" className="pulse-animation" style={{animationDelay: '3s'}} />
              </g>
            </svg>
          </div>
          
          {/* Vital monitoring dashboard element */}
          <div className="absolute right-[16%] bottom-1/4 wave-animation">
            <svg width="160" height="80" viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.2">
                {/* Heart rate line */}
                <path 
                  d="M10,40 L30,40 L35,20 L40,60 L45,30 L50,50 L55,40 L150,40" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.5)" 
                  strokeWidth="0.7"
                />
                
                {/* Time markers */}
                <line x1="40" y1="65" x2="40" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="80" y1="65" x2="80" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="120" y1="65" x2="120" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                
                {/* Baseline */}
                <line x1="10" y1="65" x2="150" y2="65" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" strokeDasharray="2,2" />
              </g>
            </svg>
          </div>
        </div>
        
        {/* Subtle holographic glow effects */}
        <div className="absolute top-40 left-1/4 w-[350px] h-[350px] bg-white/5 rounded-full blur-3xl opacity-15 pulse-animation" style={{animationDuration: '15s'}}></div>
        <div className="absolute bottom-20 right-1/4 w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl opacity-15 pulse-animation" style={{animationDuration: '18s', animationDelay: '3s'}}></div>
        
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-6 relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-1 mb-8 border border-white/10 rounded-full text-xs bg-white/5 text-white/70 backdrop-blur-sm">
              <span className="font-light tracking-tight">INTELLIGENT INTERFACE</span>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-center leading-[1.1] mb-8 text-white">
            <span className="font-medium letter-spacing-wide">Glioth</span> — AI for clinical operations
          </h1>
          
          <p className="text-lg md:text-xl text-center text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Not a tool powered by AI, but an AI interface itself. Glioth learns from your 
            clinic to streamline workflows, communications, and patient care.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/assistant">
              <Button 
                className="group w-full sm:w-auto py-6 px-8 bg-white text-black hover:bg-white/90 border-0 rounded-md"
              >
                <span className="font-medium">Try Glioth</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a 
              href="#features" 
              className="flex items-center justify-center w-full sm:w-auto py-6 px-8 bg-white/5 hover:bg-white/10 rounded-md text-white border border-white/10 transition-colors backdrop-blur-sm"
            >
              <span className="font-light">See it in action</span>
            </a>
          </div>
        </div>
        
        {/* Console UI preview - Scale AI inspired */}
        <div className="relative max-w-6xl mx-auto px-6 pb-16">
          {/* Animated vector elements around the UI */}
          <div className="absolute right-10 top-10 wave-animation" style={{animationDuration: '20s'}}>
            <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M60,20 A40,40 0 1,1 60,100 A40,40 0 1,1 60,20" 
                fill="none" 
                stroke="rgba(255,255,255,0.05)" 
                strokeWidth="0.5"
                className="spin-animation"
                style={{animationDuration: '30s'}}
              />
              <circle cx="60" cy="20" r="2" fill="rgba(255,255,255,0.2)" className="pulse-animation" />
              <circle cx="60" cy="100" r="2" fill="rgba(255,255,255,0.2)" className="pulse-animation" style={{animationDelay: '1s'}} />
            </svg>
          </div>
          
          {/* Flowing data line */}
          <div className="absolute -left-10 bottom-20">
            <svg width="200" height="100" viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M0,50 C30,20 70,80 100,50 C130,20 170,80 200,50" 
                stroke="rgba(255,255,255,0.07)" 
                strokeWidth="0.5" 
                fill="none"
                className="dash-line" 
              />
            </svg>
          </div>
          
          {/* Futuristic console UI with less square paneling */}
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 bg-black/60 backdrop-blur-xl relative">
            {/* Animated subtle gradient outlines */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/3 via-transparent to-white/3 opacity-10 pulse-animation" style={{animationDuration: '15s'}}></div>
            
            {/* Subtle flowing lines */}
            <svg className="absolute inset-0 w-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <line 
                x1="0" 
                y1="0" 
                x2="100%" 
                y2="0" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="0.5"
                strokeDasharray="1,15"
                className="dash-line"
              />
            </svg>
            
            {/* Console header */}
            <div className="h-10 bg-zinc-950 border-b border-white/5 flex items-center justify-between px-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-white/10"></div>
                <div className="w-3 h-3 rounded-full bg-white/10"></div>
                <div className="w-3 h-3 rounded-full bg-white/10"></div>
              </div>
              <div className="text-xs text-white/40 font-light">glioth.ai/assistant</div>
              <div className="w-4"></div>
            </div>
            
            {/* Console grid */}
            <div className="grid grid-cols-12">
              {/* Sidebar - more minimal like Scale AI */}
              <div className="col-span-2 border-r border-white/5 py-4 px-2 bg-zinc-950">
                <div className="space-y-1">
                  <div className="py-2 px-3 rounded-md bg-white/5 text-sm font-light text-white">Assistant</div>
                  <div className="py-2 px-3 text-sm text-white/50 hover:bg-white/5 rounded-md transition-colors font-light">Conversations</div>
                  <div className="py-2 px-3 text-sm text-white/50 hover:bg-white/5 rounded-md transition-colors font-light">Forms</div>
                  <div className="py-2 px-3 text-sm text-white/50 hover:bg-white/5 rounded-md transition-colors font-light">Tasks</div>
                </div>
                
                {/* Subtle dot pattern in sidebar */}
                <div className="mt-8 opacity-10">
                  <div className="grid grid-cols-3 gap-2">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="h-1 w-1 rounded-full bg-white"></div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Main content area */}
              <div className="col-span-10 p-6 bg-gradient-to-b from-zinc-900 to-black">
                {/* Conversation thread */}
                <div className="mb-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/90 border border-white/10">G</div>
                    <div className="flex-1">
                      <div className="max-w-3xl p-4 bg-zinc-900 border border-white/5 rounded-lg rounded-tl-none text-white/90">
                        <p className="leading-relaxed font-light">Hello! I'm Glioth, your clinic's AI interface. Here's what's happening today:</p>
                        <ul className="mt-3 space-y-2.5">
                          <li className="flex items-start">
                            <div className="mr-2 mt-1 h-1 w-1 rounded-full bg-white/40"></div>
                            <span className="text-white/80 font-light">Two patient messages marked urgent require your attention</span>
                          </li>
                          <li className="flex items-start">
                            <div className="mr-2 mt-1 h-1 w-1 rounded-full bg-white/40"></div>
                            <span className="text-white/80 font-light">Three insurance forms need verification by 5:00 PM</span>
                          </li>
                          <li className="flex items-start">
                            <div className="mr-2 mt-1 h-1 w-1 rounded-full bg-white/40"></div>
                            <span className="text-white/80 font-light">Dr. Johnson's schedule has two appointment conflicts</span>
                          </li>
                        </ul>
                        <p className="mt-3 font-light">How would you like me to assist?</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Response options */}
                  <div className="ml-12 flex flex-wrap gap-2 mb-6">
                    <div className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-xs text-white/70 hover:bg-zinc-800 transition-colors cursor-pointer">
                      Handle urgent messages
                    </div>
                    <div className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-xs text-white/70 hover:bg-zinc-800 transition-colors cursor-pointer">
                      Verify insurance forms
                    </div>
                    <div className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-xs text-white/70 hover:bg-zinc-800 transition-colors cursor-pointer">
                      Resolve schedule conflicts
                    </div>
                  </div>
                </div>
                
                {/* Input area */}
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Message Glioth..."
                    className="w-full bg-zinc-900 border border-white/5 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-white/20 placeholder:text-white/30 font-light"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
                    <PlusCircle className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section - Scale AI monochromatic style */}
      <section id="features" className="py-24 border-b border-white/5 relative overflow-hidden bg-black">
        {/* Interactive futuristic vector elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated flowing network */}
          <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <g opacity="0.5">
              <path 
                d="M0,100 C200,150 400,50 600,100 C800,150 1000,50 1200,100" 
                stroke="rgba(255,255,255,0.03)" 
                fill="none" 
                strokeWidth="0.5"
                className="dash-line"
              />
            </g>
          </svg>
          
          {/* Neural network visualization */}
          <div className="absolute right-20 top-1/3 float-animation" style={{animationDuration: '25s'}}>
            <svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.15">
                {/* Neural network nodes */}
                <circle cx="150" cy="150" r="3" fill="white" className="pulse-animation" />
                <circle cx="100" cy="100" r="2" fill="white" className="pulse-animation" style={{animationDelay: '0.5s'}} />
                <circle cx="200" cy="100" r="2" fill="white" className="pulse-animation" style={{animationDelay: '1s'}} />
                <circle cx="80" cy="180" r="2" fill="white" className="pulse-animation" style={{animationDelay: '1.5s'}} />
                <circle cx="220" cy="180" r="2" fill="white" className="pulse-animation" style={{animationDelay: '2s'}} />
                <circle cx="150" cy="50" r="2" fill="white" className="pulse-animation" style={{animationDelay: '2.5s'}} />
                <circle cx="150" cy="250" r="2" fill="white" className="pulse-animation" style={{animationDelay: '3s'}} />
                
                {/* Neural network connections */}
                <line x1="150" y1="150" x2="100" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="150" y1="150" x2="200" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="150" y1="150" x2="80" y2="180" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="150" y1="150" x2="220" y2="180" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="150" y1="150" x2="150" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                <line x1="150" y1="150" x2="150" y2="250" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                
                <circle cx="150" cy="150" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" className="spin-animation" style={{animationDuration: '20s'}} />
              </g>
            </svg>
          </div>
          
          {/* Sparse dot pattern */}
          <div className="absolute inset-0 opacity-3">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, white 0.5px, transparent 0.5px)',
              backgroundSize: '50px 50px'
            }}></div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="inline-flex items-center px-3 py-1 mb-6 border border-white/10 rounded-full text-xs bg-white/5 text-white/70 backdrop-blur-sm">
              <span className="font-light tracking-tight">INTERFACE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 text-white">
              One AI interface, endless capabilities
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto font-light">
              Glioth is not a collection of tools, but a unified AI interface that adapts to your clinical workflow.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Agent feature - Scale AI style card */}
            <div className="group p-8 rounded-lg bg-zinc-950 border border-white/5 transition-all duration-300 hover:border-white/10 relative overflow-hidden">
              {/* Futuristic vector elements */}
              <div className="absolute top-0 right-0 w-40 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-40 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mb-6 border border-white/10">
                  <BrainCircuit className="h-6 w-6 text-white/70" />
                </div>
                
                <h3 className="text-xl font-light mb-4 text-white">
                  Glioth Intelligence
                </h3>
                
                <p className="text-white/60 mb-6 leading-relaxed font-light">
                  Your clinic's unified AI interface understands context, learns from interactions, and anticipates needs to streamline clinical operations.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Patient history contextual understanding</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Adaptive learning from workflow patterns</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">HIPAA-compliant data processing</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Conversations feature - Scale AI style card */}
            <div className="group p-8 rounded-lg bg-zinc-950 border border-white/5 transition-all duration-300 hover:border-white/10 relative overflow-hidden">
              {/* Futuristic vector elements */}
              <div className="absolute top-0 right-0 w-40 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-40 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mb-6 border border-white/10">
                  <MessageSquare className="h-6 w-6 text-white/70" />
                </div>
                
                <h3 className="text-xl font-light mb-4 text-white">
                  Conversations
                </h3>
                
                <p className="text-white/60 mb-6 leading-relaxed font-light">
                  Unify all clinical communications in one intelligent interface that handles patient inquiries, staff messages, and external communications.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Message urgency-based smart triage</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Automated appointment scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Context-aware reply suggestions</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Forms feature - Scale AI style card */}
            <div className="group p-8 rounded-lg bg-zinc-950 border border-white/5 transition-all duration-300 hover:border-white/10 relative overflow-hidden">
              {/* Futuristic vector elements */}
              <div className="absolute top-0 right-0 w-40 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-40 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mb-6 border border-white/10">
                  <FileCheck className="h-6 w-6 text-white/70" />
                </div>
                
                <h3 className="text-xl font-light mb-4 text-white">
                  Forms
                </h3>
                
                <p className="text-white/60 mb-6 leading-relaxed font-light">
                  Replace paperwork with intelligent document processing. Create, pre-fill, and validate forms automatically based on context and requirements.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">AI-powered invoice generation</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Dynamic patient intake processing</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Insurance verification streamlining</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tasks feature - Scale AI style card */}
            <div className="group p-8 rounded-lg bg-zinc-950 border border-white/5 transition-all duration-300 hover:border-white/10 relative overflow-hidden">
              {/* Futuristic vector elements */}
              <div className="absolute top-0 right-0 w-40 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-40 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mb-6 border border-white/10">
                  <Calendar className="h-6 w-6 text-white/70" />
                </div>
                
                <h3 className="text-xl font-light mb-4 text-white">
                  Tasks
                </h3>
                
                <p className="text-white/60 mb-6 leading-relaxed font-light">
                  Intelligent workflow management that adapts to your clinic's unique processes to prioritize, assign, and track tasks efficiently.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Resource-optimized scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Automated follow-up workflows</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                    <span className="text-white/70 font-light">Treatment preparation assistance</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works section - Scale AI monochrome style */}
      <section id="how-it-works" className="py-24 border-b border-white/5 relative overflow-hidden bg-black">
        {/* Animated modern futuristic vectors */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Flowing data streams */}
          <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M-100,150 Q150,50 400,150 T900,150" 
              fill="none" 
              stroke="rgba(255,255,255,0.03)" 
              strokeWidth="1"
              className="dash-line"
              style={{animationDuration: '40s'}}
            />
            <path 
              d="M-100,300 Q150,400 400,300 T900,300" 
              fill="none" 
              stroke="rgba(255,255,255,0.02)" 
              strokeWidth="1"
              className="dash-line"
              style={{animationDuration: '35s', animationDelay: '2s'}}
            />
          </svg>
          
          {/* Animated branching diagram */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 float-animation">
            <svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
              <g>
                {/* Main connection lines */}
                <line x1="400" y1="30" x2="400" y2="370" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="5,5" />
                <line x1="200" y1="200" x2="600" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="5,5" />
                
                {/* Orbital circles */}
                <circle cx="400" cy="200" r="150" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" className="spin-animation" style={{animationDuration: '60s'}} />
                <circle cx="400" cy="200" r="100" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" className="spin-animation" style={{animationDuration: '40s', animationDirection: 'reverse'}} />
                <circle cx="400" cy="200" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" className="spin-animation" style={{animationDuration: '20s'}} />
                
                {/* Pulsing nodes */}
                <circle cx="400" cy="200" r="5" fill="rgba(255,255,255,0.1)" className="pulse-animation" />
                <circle cx="550" cy="200" r="3" fill="rgba(255,255,255,0.07)" className="pulse-animation" style={{animationDelay: '1s'}} />
                <circle cx="250" cy="200" r="3" fill="rgba(255,255,255,0.07)" className="pulse-animation" style={{animationDelay: '2s'}} />
                <circle cx="400" cy="350" r="3" fill="rgba(255,255,255,0.07)" className="pulse-animation" style={{animationDelay: '3s'}} />
                <circle cx="400" cy="50" r="3" fill="rgba(255,255,255,0.07)" className="pulse-animation" style={{animationDelay: '4s'}} />
              </g>
            </svg>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="inline-flex items-center px-3 py-1 mb-6 border border-white/10 rounded-full text-xs bg-white/5 text-white/70 backdrop-blur-sm">
              <span className="font-light tracking-tight">IMPLEMENTATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 text-white">
              How Glioth works
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto font-light">
              A seamless integration process designed to adapt to your clinical workflow
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 - Scale AI style */}
            <div className="relative group">
              {/* Connection line */}
              <div className="hidden md:block absolute top-16 left-full w-full h-px bg-gradient-to-r from-white/20 to-transparent -translate-x-8 z-0"></div>
              
              <div className="relative z-10 flex flex-col">
                <div className="mb-6 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mr-4">
                    <span className="text-white/70 text-sm font-light">01</span>
                  </div>
                  <h3 className="text-xl font-light text-white">Connect systems</h3>
                </div>
                <p className="text-white/60 leading-relaxed font-light pl-14">
                  Securely integrate with your existing EHR and clinical systems through protected API connections and data synchronization.
                </p>
              </div>
            </div>
            
            {/* Step 2 - Scale AI style */}
            <div className="relative group">
              {/* Connection line */}
              <div className="hidden md:block absolute top-16 left-full w-full h-px bg-gradient-to-r from-white/20 to-transparent -translate-x-8 z-0"></div>
              
              <div className="relative z-10 flex flex-col">
                <div className="mb-6 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mr-4">
                    <span className="text-white/70 text-sm font-light">02</span>
                  </div>
                  <h3 className="text-xl font-light text-white">AI adaptation</h3>
                </div>
                <p className="text-white/60 leading-relaxed font-light pl-14">
                  Advanced language models analyze your clinic's workflow patterns, terminology, and preferences to create a tailored interface.
                </p>
              </div>
            </div>
            
            {/* Step 3 - Scale AI style */}
            <div className="relative group">
              <div className="relative z-10 flex flex-col">
                <div className="mb-6 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mr-4">
                    <span className="text-white/70 text-sm font-light">03</span>
                  </div>
                  <h3 className="text-xl font-light text-white">Unified interface</h3>
                </div>
                <p className="text-white/60 leading-relaxed font-light pl-14">
                  Access all features through a single, intuitive chat interface that handles communications, workflows, and documentation seamlessly.
                </p>
              </div>
            </div>
          </div>
          
          {/* Security callout - Scale AI monochrome style */}
          <div id="security" className="mt-24 pt-8">
            <div className="p-10 rounded-lg border border-white/5 bg-zinc-950 relative overflow-hidden">
              {/* Futuristic vector elements */}
              <div className="absolute right-0 top-0 w-56 h-56 border border-white/5 rounded-full -translate-y-1/2 translate-x-1/4 opacity-20"></div>
              <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent right-1/3"></div>
              <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent bottom-10"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between flex-col md:flex-row gap-8 mb-12">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center border border-white/10">
                      <Shield className="h-6 w-6 text-white/70" />
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <h4 className="text-xl font-light text-white">Enterprise-Grade Security</h4>
                        <div className="ml-3 px-2 py-0.5 rounded-full border border-white/10 bg-zinc-900 text-xs text-white/60 font-light">HIPAA Compliant</div>
                      </div>
                      <p className="text-white/60 max-w-2xl font-light">
                        Glioth is designed with security as its foundation. Patient data is protected with end-to-end encryption and advanced access controls that exceed healthcare industry standards.
                      </p>
                    </div>
                  </div>
                  <a href="#security" className="flex items-center px-4 py-2 rounded bg-zinc-900 border border-white/5 hover:border-white/10 transition-colors">
                    <span className="text-xs text-white/60 mr-2 font-light">Learn more</span>
                    <ArrowRight className="h-3 w-3 text-white/60" />
                  </a>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="flex flex-col p-6 rounded bg-zinc-900/50 border border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-white/5">
                        <Fingerprint className="h-4 w-4 text-white/60" />
                      </div>
                      <h5 className="text-white/90 font-light">Authentication</h5>
                    </div>
                    <p className="text-white/60 text-sm font-light">Multi-factor authentication and granular role-based access controls with detailed audit logging</p>
                  </div>
                  
                  <div className="flex flex-col p-6 rounded bg-zinc-900/50 border border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-white/5">
                        <Lock className="h-4 w-4 text-white/60" />
                      </div>
                      <h5 className="text-white/90 font-light">Encryption</h5>
                    </div>
                    <p className="text-white/60 text-sm font-light">End-to-end AES-256 encryption for all data at rest and in transit with secure key management</p>
                  </div>
                  
                  <div className="flex flex-col p-6 rounded bg-zinc-900/50 border border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-white/5">
                        <BarChart className="h-4 w-4 text-white/60" />
                      </div>
                      <h5 className="text-white/90 font-light">Monitoring</h5>
                    </div>
                    <p className="text-white/60 text-sm font-light">Continuous security monitoring and regular penetration testing by independent security experts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section - Scale AI monochrome style */}
      <section className="py-28 relative overflow-hidden bg-black">
        {/* Modern animated vector elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Radial gradient pulse */}
          <div className="absolute left-1/2 top-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2">
            <div className="w-full h-full rounded-full bg-gradient-to-r from-transparent via-white/2 to-transparent opacity-10 pulse-animation" style={{animationDuration: '20s'}}></div>
          </div>
          
          {/* Animated data flow */}
          <div className="absolute inset-0">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M0,250 C300,150 700,350 1000,250" 
                stroke="rgba(255,255,255,0.03)" 
                strokeWidth="0.5" 
                fill="none"
                className="dash-line"
                style={{animationDuration: '30s'}}
              />
            </svg>
          </div>
          
          {/* Neural network visualization */}
          <div className="absolute left-20 bottom-10 wave-animation" style={{animationDuration: '25s'}}>
            <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.1">
                <circle cx="100" cy="100" r="2" fill="white" className="pulse-animation" />
                <circle cx="140" cy="80" r="1" fill="white" className="pulse-animation" style={{animationDelay: '1s'}} />
                <circle cx="70" cy="130" r="1" fill="white" className="pulse-animation" style={{animationDelay: '2s'}} />
                <circle cx="160" cy="130" r="1" fill="white" className="pulse-animation" style={{animationDelay: '3s'}} />
                <circle cx="50" cy="70" r="1" fill="white" className="pulse-animation" style={{animationDelay: '4s'}} />
                
                <line x1="100" y1="100" x2="140" y2="80" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
                <line x1="100" y1="100" x2="70" y2="130" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
                <line x1="100" y1="100" x2="160" y2="130" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
                <line x1="100" y1="100" x2="50" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
              </g>
            </svg>
          </div>
          
          {/* Spinning orbital element */}
          <div className="absolute right-20 top-20 float-animation">
            <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" className="spin-animation" />
              <circle cx="60" cy="60" r="2" fill="rgba(255,255,255,0.1)" className="pulse-animation" />
              <circle cx="60" cy="20" r="1" fill="rgba(255,255,255,0.1)" className="pulse-animation" style={{animationDelay: '1s'}} />
            </svg>
          </div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 text-white">
              Ready to transform your clinic operations?
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              Join forward-thinking healthcare providers who use Glioth as their AI interface
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* CTA Form - Scale AI style */}
            <div className="bg-zinc-950 p-8 rounded-lg border border-white/5">
              <div className="mb-6">
                <h3 className="text-xl font-light text-white mb-2">Get early access</h3>
                <p className="text-white/60 text-sm font-light">
                  Limited spots available for our early access program
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/5 rounded-md py-3 px-4 text-white focus:outline-none focus:border-white/20 placeholder:text-white/30 font-light"
                  />
                </div>
                <Button className="w-full py-3 bg-white hover:bg-white/90 text-black border-0 rounded-md transition-colors">
                  <span className="font-medium">Request access</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="text-xs text-white/40 mt-2 font-light">
                  By requesting access, you agree to our <a href="#" className="text-white/60 hover:text-white transition-colors">Terms</a> and <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
                </p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-sm">M</div>
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-sm">D</div>
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-sm">S</div>
                  </div>
                  <div className="ml-3">
                    <div className="text-white/60 text-xs font-light">Trusted by 50+ clinical organizations</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Testimonial - Scale AI style */}
            <div className="bg-zinc-950/50 p-8 rounded-lg border border-white/5 relative">
              {/* Vector lines around card */}
              <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent top-0"></div>
              <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent right-0"></div>
              
              <div className="flex flex-col space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-sm">J</div>
                  <div>
                    <div className="text-white/90 font-light">Dr. Jennifer Miller</div>
                    <div className="text-white/50 text-xs font-light">Medical Director, ClearHealth Clinic</div>
                  </div>
                </div>
                
                <div>
                  <p className="text-white/70 font-light leading-relaxed">
                    "Glioth has completely transformed our clinical operations. The AI interface seamlessly integrates with our workflow, saving our staff hours of administrative work and improving patient communication."
                  </p>
                </div>
                
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 text-white/60" />
                  ))}
                </div>
                
                <div className="flex items-center border-t border-white/5 pt-4 mt-2">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center">
                      <div className="text-xs text-white/50 font-light">
                        <span className="text-white/80 mr-1">46%</span> reduction in admin time
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="text-xs text-white/50 font-light">
                        <span className="text-white/80 mr-1">98%</span> staff satisfaction
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Scale AI monochrome style */}
      <footer className="py-16 border-t border-white/5 bg-zinc-950">
        {/* Vector elements */}
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent top-0"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="mb-4">
                <div className="text-xl font-medium tracking-tight text-white">Glioth</div>
              </div>
              <p className="text-white/50 max-w-xs text-sm font-light leading-relaxed mb-6">
                The unified AI interface for clinical operations that streamlines workflows and enhances patient care through intelligent automation.
              </p>
              
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/20 transition-colors">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/20 transition-colors">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/20 transition-colors">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h5 className="font-light mb-5 text-sm text-white/90">Platform</h5>
              <ul className="space-y-4">
                <li><a href="#features" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Features</a></li>
                <li><a href="#how-it-works" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Implementation</a></li>
                <li><a href="#security" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Security</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-light mb-5 text-sm text-white/90">Resources</h5>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Documentation</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">API Reference</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-light mb-5 text-sm text-white/90">Company</h5>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">About</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Careers</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Privacy</a></li>
                <li><a href="#" className="text-sm text-white/50 hover:text-white/80 transition-colors font-light">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/5">
            <div className="text-xs text-white/40 mb-4 md:mb-0 font-light">
              © 2025 Glioth. All rights reserved.
            </div>
            <div className="flex items-center">
              <div className="text-xs text-white/40 font-light flex items-center">
                <span className="flex items-center mr-5">
                  <Shield className="h-3 w-3 mr-1.5 text-white/30" /> HIPAA Compliant
                </span>
                <span className="flex items-center">
                  <Lock className="h-3 w-3 mr-1.5 text-white/30" /> SOC 2 Certified
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}