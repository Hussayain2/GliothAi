import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { TypeAnimation } from 'react-type-animation';
import HolographicBlocks from "@/components/effects/HolographicBlocks";
import { 
  ArrowRight, 
  MessageSquare, 
  FileText, 
  CalendarDays, 
  Sparkles,
  ChevronRight,
  ChevronLeft,
  PlusCircle,
  Star,
  Zap,
  Lock,
  User,
  Users,
  ExternalLink,
  Calendar,
  Mail,
  File,
  FileCheck,
  Megaphone,
  Gauge,
  Shield,
  Fingerprint,
  UserPlus,
  BarChart,
  BrainCircuit,
  Clock,
  Check
} from "lucide-react";

export default function Landing() {
  const [activeBenefit, setActiveBenefit] = useState("workflow");
  const [autoSwitchEnabled, setAutoSwitchEnabled] = useState(true);
  
  // Auto-switching tabs effect
  useEffect(() => {
    if (!autoSwitchEnabled) return;
    
    const switchInterval = 3000; // Switch tabs every 3 seconds
    const tabs = ['ai', 'conversations', 'forms', 'tasks'];
    
    const intervalId = setInterval(() => {
      // Find current active tab
      const currentActive = document.querySelector('[data-tab].bg-white\\/10');
      if (!currentActive) return;
      
      const currentTabId = currentActive.getAttribute('data-tab') || '';
      const currentIndex = tabs.indexOf(currentTabId);
      const nextIndex = (currentIndex + 1) % tabs.length;
      
      // Get the next tab element
      const nextTab = document.querySelector(`[data-tab="${tabs[nextIndex]}"]`);
      if (!nextTab) return;
      
      // Reset all tabs
      document.querySelectorAll('[data-tab]').forEach(tab => {
        tab.classList.remove('bg-white/10', 'text-white');
        tab.classList.add('text-white/60');
      });
      
      // Activate next tab
      nextTab.classList.add('bg-white/10', 'text-white');
      nextTab.classList.remove('text-white/60');
      
      // Hide all content
      document.querySelectorAll('[data-content]').forEach(content => {
        content.classList.add('hidden');
        content.classList.remove('animate-fadeIn');
      });
      
      // Show next content with animation
      const nextContent = tabs[nextIndex];
      const contentEl = document.querySelector(`[data-content="${nextContent}"]`);
      if (contentEl) {
        contentEl.classList.remove('hidden');
        contentEl.classList.add('animate-fadeIn');
      }
    }, switchInterval);
    
    // Pause auto-switching when user interacts with tabs
    const tabElements = document.querySelectorAll('[data-tab]');
    const handleTabClick = () => {
      setAutoSwitchEnabled(false);
      setTimeout(() => setAutoSwitchEnabled(true), 15000); // Resume after 15 seconds of inactivity
    };
    
    tabElements.forEach(tab => {
      tab.addEventListener('click', handleTabClick);
    });
    
    return () => {
      clearInterval(intervalId);
      tabElements.forEach(tab => {
        tab.removeEventListener('click', handleTabClick);
      });
    };
  }, [autoSwitchEnabled]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans antialiased">
      {/* Modern navbar inspired by DeepSeek/OpenAI */}
      <header className="bg-black/80 backdrop-blur-xl fixed top-0 left-0 right-0 z-50 border-b border-white/5 px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <div>
              <span className="text-2xl glioth-logo">Glioth</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-white/70 hover:text-white transition-colors">How It Works</a>
            <a href="#security" className="text-sm text-white/70 hover:text-white transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-sm font-normal hidden sm:flex text-white/70 hover:text-white">Sign in</Button>
            </Link>
            <Link href="/signup">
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

      {/* Hero section - Pure ChatGPT/Scale AI inspired with ultra-minimal aesthetic */}
      <section className="relative overflow-hidden border-b border-white/5 pt-28 pb-0 bg-black">
        {/* Extremely subtle background patterns - ChatGPT style */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          {/* Neural network nodes - ChatGPT style */}
          <div className="absolute w-full h-full opacity-[0.01]">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <rect width="100%" height="100%" fill="url(#grid)" />
              <defs>
                <pattern id="grid" width="3" height="3" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.15" fill="white" />
                </pattern>
              </defs>
            </svg>
          </div>
        </div>
        
        {/* Holographic blocks animation */}
        <div className="absolute inset-0 opacity-40">
          <HolographicBlocks animate={true} blockCount={20} color="#ffffff" />
        </div>
        
        {/* Extremely minimal main content container - Scale AI style */}
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          {/* Ultra-minimalist heading with benefits as revolving text - Scale AI style */}
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-center leading-[1.1] mb-8 text-white">
            <span className="text-white/80">
              <TypeAnimation
                sequence={[
                  'Save time with intelligent workflow',
                  2000,
                  'Reduce errors with AI assistance',
                  2000,
                  'Streamline clinical communications',
                  2000,
                  'Optimize resource allocation',
                  2000,
                  'HIPAA-compliant documentation',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h1>
          
          {/* Clean, crisp description - ChatGPT style */}
          <p className="text-sm md:text-base text-center text-white/60 max-w-xl mx-auto mb-10 leading-relaxed font-light">
            Not a tool powered by AI, but the AI interface itself. Our platform streamlines clinical workflows through natural conversation.
          </p>
          
          {/* ChatGPT-inspired action buttons - exact style match */}
          <div className="flex flex-col sm:flex-row gap-2 justify-center mb-20">
            <Link href="/signup">
              <Button 
                className="w-full sm:w-auto h-10 px-4 bg-white text-black hover:bg-white/95 border-0 rounded-md transition-colors"
              >
                <span className="font-normal text-sm">Try it now</span>
              </Button>
            </Link>
            <a 
              href="#features" 
              className="flex items-center justify-center w-full sm:w-auto h-10 px-4 bg-transparent hover:bg-white/[0.03] rounded-md text-white border border-white/10 transition-colors"
            >
              <span className="font-light text-sm text-white/80">Learn more</span>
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
            {/* Subtle background highlight with interactive animation */}
            <div 
              className="absolute inset-0 bg-white/5 opacity-5 transition-opacity duration-500"
              onClick={() => {
                // Cycle through the different tabs to showcase all features
                const tabs = document.querySelectorAll('[data-tab]');
                const currentActive = document.querySelector('[data-tab].bg-white\\/10');
                
                if (!currentActive) return;
                
                let nextTab;
                if (currentActive.getAttribute('data-tab') === 'ai') {
                  nextTab = document.querySelector('[data-tab="conversations"]');
                } else if (currentActive.getAttribute('data-tab') === 'conversations') {
                  nextTab = document.querySelector('[data-tab="forms"]');
                } else if (currentActive.getAttribute('data-tab') === 'forms') {
                  nextTab = document.querySelector('[data-tab="tasks"]');
                } else {
                  nextTab = document.querySelector('[data-tab="ai"]');
                }
                
                if (nextTab) {
                  // Reset all tabs
                  tabs.forEach(tab => {
                    tab.classList.remove('bg-white/10', 'text-white');
                    tab.classList.add('text-white/60');
                  });
                  
                  // Set the next tab active
                  nextTab.classList.add('bg-white/10', 'text-white');
                  nextTab.classList.remove('text-white/60');
                  
                  // Switch content
                  const nextContent = nextTab.getAttribute('data-tab') || '';
                  document.querySelectorAll('[data-content]').forEach(c => c.classList.add('hidden'));
                  document.querySelector(`[data-content="${nextContent}"]`)?.classList.remove('hidden');
                  
                  // Flash animation
                  const bg = document.querySelector('.bg-white\\/5.opacity-5');
                  if (bg) {
                    bg.classList.add('opacity-10');
                    setTimeout(() => bg.classList.remove('opacity-10'), 200);
                  }
                }
              }}
            ></div>
            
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
              <div className="text-xs text-white/40 font-extralight">ai-interface.app/assistant</div>
              <div className="w-4"></div>
            </div>
            
            {/* Console grid */}
            <div className="grid grid-cols-12">
              {/* Sidebar - updated to match new UI */}
              <div className="col-span-2 border-r border-white/5 py-4 px-2 bg-zinc-950">
                {/* Logo and app name */}
                <div className="p-2 mb-2">
                  <div className="flex items-center">
                    <span className="text-xl text-white font-light">AI Interface</span>
                  </div>
                  <div className="text-xs text-white/40 mt-1">Business Suite</div>
                </div>
                
                <div className="space-y-1">
                  {/* AI - Active Tab */}
                  <div 
                    className="flex items-center px-3 py-2 text-sm bg-white/10 text-white font-light rounded-md transition-colors cursor-pointer"
                    onClick={() => {
                      const tabs = document.querySelectorAll('[data-tab]');
                      tabs.forEach(tab => tab.classList.remove('bg-white/10', 'text-white'));
                      tabs.forEach(tab => tab.classList.add('text-white/60'));
                      const currentTab = document.querySelector('[data-tab="ai"]');
                      if (currentTab) {
                        currentTab.classList.add('bg-white/10', 'text-white');
                        currentTab.classList.remove('text-white/60');
                      }
                      // Switch content
                      document.querySelectorAll('[data-content]').forEach(c => c.classList.add('hidden'));
                      document.querySelector('[data-content="ai"]')?.classList.remove('hidden');
                    }}
                    data-tab="ai"
                  >
                    <svg className="h-4 w-4 mr-2.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    </svg>
                    <span>AI</span>
                  </div>
                  
                  {/* Conversations Tab */}
                  <div 
                    className="flex items-center px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white/80 rounded-md transition-colors cursor-pointer"
                    onClick={() => {
                      const tabs = document.querySelectorAll('[data-tab]');
                      tabs.forEach(tab => tab.classList.remove('bg-white/10', 'text-white'));
                      tabs.forEach(tab => tab.classList.add('text-white/60'));
                      const currentTab = document.querySelector('[data-tab="conversations"]');
                      if (currentTab) {
                        currentTab.classList.add('bg-white/10', 'text-white');
                        currentTab.classList.remove('text-white/60');
                      }
                      // Switch content
                      document.querySelectorAll('[data-content]').forEach(c => c.classList.add('hidden'));
                      document.querySelector('[data-content="conversations"]')?.classList.remove('hidden');
                    }}
                    data-tab="conversations"
                  >
                    <svg className="h-4 w-4 mr-2.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <span>Conversations</span>
                  </div>
                  
                  {/* Forms Tab */}
                  <div 
                    className="flex items-center px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white/80 rounded-md transition-colors cursor-pointer"
                    onClick={() => {
                      const tabs = document.querySelectorAll('[data-tab]');
                      tabs.forEach(tab => tab.classList.remove('bg-white/10', 'text-white'));
                      tabs.forEach(tab => tab.classList.add('text-white/60'));
                      const currentTab = document.querySelector('[data-tab="forms"]');
                      if (currentTab) {
                        currentTab.classList.add('bg-white/10', 'text-white');
                        currentTab.classList.remove('text-white/60');
                      }
                      // Switch content
                      document.querySelectorAll('[data-content]').forEach(c => c.classList.add('hidden'));
                      document.querySelector('[data-content="forms"]')?.classList.remove('hidden');
                    }}
                    data-tab="forms"
                  >
                    <svg className="h-4 w-4 mr-2.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><line x1="10" y1="9" x2="8" y2="9" />
                    </svg>
                    <span>Forms</span>
                  </div>
                  
                  {/* Tasks Tab */}
                  <div 
                    className="flex items-center px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white/80 rounded-md transition-colors cursor-pointer"
                    onClick={() => {
                      const tabs = document.querySelectorAll('[data-tab]');
                      tabs.forEach(tab => tab.classList.remove('bg-white/10', 'text-white'));
                      tabs.forEach(tab => tab.classList.add('text-white/60'));
                      const currentTab = document.querySelector('[data-tab="tasks"]');
                      if (currentTab) {
                        currentTab.classList.add('bg-white/10', 'text-white');
                        currentTab.classList.remove('text-white/60');
                      }
                      // Switch content
                      document.querySelectorAll('[data-content]').forEach(c => c.classList.add('hidden'));
                      document.querySelector('[data-content="tasks"]')?.classList.remove('hidden');
                    }}
                    data-tab="tasks"
                  >
                    <svg className="h-4 w-4 mr-2.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6" /><path d="m9 16 3-3 2 2 4-4" /><path d="M8 2v2" /><path d="M16 2v2" /><path d="M21 7H3" />
                    </svg>
                    <span>Tasks</span>
                  </div>
                </div>
                
                {/* Feed section */}
                <div className="mt-8 pt-5 border-t border-white/5">
                  <h3 className="text-xs text-white/40 font-light mb-3 px-3">
                    Feed
                  </h3>
                  
                  {/* AI Chat Preview */}
                  <div className="flex items-center px-3 py-2 text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors cursor-pointer rounded-md">
                    <svg className="h-4 w-4 mr-2.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    </svg>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm truncate">Data analysis question</div>
                      <div className="text-xs text-white/40 truncate">How to visualize results?</div>
                    </div>
                  </div>
                  
                  {/* Recent Conversation */}
                  <div className="flex items-center px-3 py-2 text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors cursor-pointer rounded-md">
                    <svg className="h-4 w-4 mr-2.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm truncate">Marketing Team</div>
                      <div className="text-xs text-white/40 truncate">New campaign draft</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Main content area - with multiple views */}
              <div className="col-span-10 p-6 bg-zinc-950">
                {/* AI Chat View - Invoice interaction */}
                <div data-content="ai">
                  <div className="mb-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/90 border border-white/10">U</div>
                      <div className="flex-1">
                        <div className="max-w-3xl p-4 bg-white/5 border border-white/5 rounded-lg rounded-tl-none text-white/90">
                          <p className="leading-relaxed font-light">Please send an invoice to client ABC Corp for the project we completed last week.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/90 border border-white/10">A</div>
                      <div className="flex-1">
                        <div className="max-w-3xl p-4 bg-zinc-900 border border-white/5 rounded-lg rounded-tl-none text-white/90">
                          <p className="leading-relaxed font-light">I'll help you create and send an invoice to ABC Corp. I found these details in your records:</p>
                          <ul className="mt-3 space-y-2">
                            <li className="flex items-start">
                              <div className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-white/40"></div>
                              <span className="text-white/80 font-light">Project: Website Redesign</span>
                            </li>
                            <li className="flex items-start">
                              <div className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-white/40"></div>
                              <span className="text-white/80 font-light">Amount: $4,500</span>
                            </li>
                            <li className="flex items-start">
                              <div className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-white/40"></div>
                              <span className="text-white/80 font-light">Contact: John Smith (john@abccorp.com)</span>
                            </li>
                          </ul>
                          <p className="mt-3 font-light">Would you like me to generate the invoice with these details?</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Response options */}
                    <div className="ml-12 flex flex-wrap gap-2 mb-6">
                      <div className="px-3 py-1.5 bg-white/10 border border-white/10 rounded-full text-xs text-white/90 hover:bg-white/15 transition-colors cursor-pointer">
                        Yes, create the invoice
                      </div>
                      <div className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-xs text-white/70 hover:bg-zinc-800 transition-colors cursor-pointer">
                        Adjust the amount to $5,000
                      </div>
                      <div className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-xs text-white/70 hover:bg-zinc-800 transition-colors cursor-pointer">
                        Add payment terms (Net 30)
                      </div>
                    </div>
                  </div>
                  
                  {/* Input area */}
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Message AI Assistant..."
                      className="w-full bg-zinc-900 border border-white/5 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-white/20 placeholder:text-white/30 font-light"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
                      <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 8v8"></path>
                        <path d="M8 12h8"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Conversations View - AI sorting */}
                <div data-content="conversations" className="hidden">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-light text-white">Conversations</h2>
                    <div className="flex space-x-2">
                      <div className="relative">
                        <button className="px-3 py-1.5 bg-white/5 text-white/70 rounded-md hover:bg-white/10 transition-colors text-xs flex items-center">
                          <svg className="h-3.5 w-3.5 mr-1.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                          </svg>
                          Views
                        </button>
                      </div>
                      <button className="px-3 py-1.5 bg-white/5 text-white/70 rounded-md hover:bg-white/10 transition-colors text-xs">
                        New Conversation
                      </button>
                    </div>
                  </div>
                  
                  {/* Connected channels - simplified */}
                  <div className="mb-4">
                    <div className="flex items-center mb-2 justify-between">
                      <h3 className="text-xs text-white/60">CONNECTED CHANNELS</h3>
                      <div className="text-xs text-white/50">All messages synced in real-time</div>
                    </div>
                    <div className="flex gap-2 mb-4">
                      <div className="flex items-center px-2 py-1 bg-white/5 rounded border border-white/10 text-xs">
                        <svg className="h-3 w-3 mr-1.5 text-white/70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                          <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                        <span className="text-white/80">Email</span>
                        <span className="ml-1 text-white/40 text-[10px]">•</span>
                        <span className="ml-1 text-white/60 text-[10px]">Active</span>
                      </div>
                      
                      <div className="flex items-center px-2 py-1 bg-white/5 rounded border border-white/10 text-xs">
                        <svg className="h-3 w-3 mr-1.5 text-white/70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                        <span className="text-white/80">WhatsApp</span>
                        <span className="ml-1 text-white/40 text-[10px]">•</span>
                        <span className="ml-1 text-white/60 text-[10px]">Active</span>
                      </div>
                      
                      <div className="flex items-center px-2 py-1 bg-white/5 rounded border border-white/10 text-xs">
                        <svg className="h-3 w-3 mr-1.5 text-white/70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                        <span className="text-white/80">Messenger</span>
                        <span className="ml-1 text-white/40 text-[10px]">•</span>
                        <span className="ml-1 text-white/60 text-[10px]">Active</span>
                      </div>
                      
                      <button className="text-xs text-white/70 px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 flex items-center">
                        <svg className="h-3 w-3 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M5 12h14"/>
                        </svg>
                        Add
                      </button>
                    </div>
                  </div>
                  
                  {/* View categories */}
                  <div className="flex mb-6 border-b border-white/5 pb-4">
                    <div className="mr-4 px-3 py-1.5 bg-white/10 text-white rounded-md text-xs flex items-center">
                      <div className="w-2 h-2 rounded-full bg-white/60 mr-2"></div>
                      Finance
                      <span className="ml-2 px-1.5 py-0.5 bg-white/10 rounded text-[10px]">3</span>
                    </div>
                    <div className="mr-4 px-3 py-1.5 text-white/60 hover:bg-white/5 rounded-md text-xs flex items-center cursor-pointer">
                      <div className="w-2 h-2 rounded-full bg-white/40 mr-2"></div>
                      Marketing
                      <span className="ml-2 px-1.5 py-0.5 bg-white/10 rounded text-[10px]">5</span>
                    </div>
                    <div className="mr-4 px-3 py-1.5 text-white/60 hover:bg-white/5 rounded-md text-xs flex items-center cursor-pointer">
                      <div className="w-2 h-2 rounded-full bg-white/40 mr-2"></div>
                      Support
                      <span className="ml-2 px-1.5 py-0.5 bg-white/10 rounded text-[10px]">2</span>
                    </div>
                  </div>
                  
                  {/* Conversation list - Finance */}
                  <div className="space-y-3">
                    <div className="p-4 border-l-2 border-blue-400 border border-white/5 bg-white/5 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center">
                          <div className="w-6 h-6 rounded-full bg-white/10 mr-3 flex items-center justify-center text-xs">
                            I
                          </div>
                          <span className="text-white font-light">Invoice #4392</span>
                          <span className="ml-2 px-1.5 py-0.5 bg-white/10 rounded-sm text-[10px] text-blue-300">Finance</span>
                        </div>
                        <span className="text-xs text-white/40">1h ago</span>
                      </div>
                      <p className="text-sm text-white/60 truncate">Client requesting clarification on service fees for monthly retainer</p>
                      <div className="flex mt-3">
                        <div className="px-2 py-1 bg-white/10 text-xs rounded text-white/70 cursor-pointer hover:bg-white/15 transition-colors">
                          Reply
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border-l-2 border-blue-400 border border-white/5 bg-white/5 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center">
                          <div className="w-6 h-6 rounded-full bg-white/10 mr-3 flex items-center justify-center text-xs">
                            P
                          </div>
                          <span className="text-white font-light">Project Budget</span>
                          <span className="ml-2 px-1.5 py-0.5 bg-white/10 rounded-sm text-[10px] text-blue-300">Finance</span>
                        </div>
                        <span className="text-xs text-white/40">3h ago</span>
                      </div>
                      <p className="text-sm text-white/60 truncate">Updated Q2 project budget approved - please review allocation details</p>
                      <div className="flex mt-3">
                        <div className="px-2 py-1 bg-white/10 text-xs rounded text-white/70 cursor-pointer hover:bg-white/15 transition-colors">
                          Reply
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-white/40 mt-4 mb-2 font-light">
                      Finance-related conversations automatically categorized by AI
                    </div>
                  </div>
                </div>
                
                {/* Forms View - Form Builder */}
                <div data-content="forms" className="hidden">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-light text-white">Forms</h2>
                    <div className="flex space-x-2">
                      <div className="px-3 py-1.5 text-sm bg-white/5 text-white/70 rounded-md">All Documents</div>
                      <div className="px-3 py-1.5 text-sm text-white/40 hover:bg-white/5 rounded-md cursor-pointer">Templates</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-6 gap-6">
                    <div className="col-span-2">
                      {/* Forms list with selected item */}
                      <div className="space-y-3">
                        <div className="p-4 border border-white/5 bg-white/5 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center">
                              <div className="w-6 h-6 rounded-full bg-white/10 mr-3 flex items-center justify-center">
                                <svg className="h-3 w-3 text-white/60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                                  <polyline points="14 2 14 8 20 8" />
                                </svg>
                              </div>
                              <span className="text-white font-light">Client Intake Form</span>
                            </div>
                            <span className="text-xs text-white/40">2d ago</span>
                          </div>
                          <div className="flex mt-2 space-x-2">
                            <div className="px-2 py-1 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs">
                              12 responses
                            </div>
                            <div className="px-2 py-1 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs">
                              Active
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-4 border border-white/5 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                          <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center">
                              <div className="w-6 h-6 rounded-full bg-white/10 mr-3 flex items-center justify-center">
                                <svg className="h-3 w-3 text-white/60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                                  <polyline points="14 2 14 8 20 8" />
                                </svg>
                              </div>
                              <span className="text-white/80 font-light">Feedback Survey</span>
                            </div>
                            <span className="text-xs text-white/40">5d ago</span>
                          </div>
                          <div className="flex mt-2 space-x-2">
                            <div className="px-2 py-1 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs">
                              8 responses
                            </div>
                          </div>
                        </div>
                        
                        <div className="px-4 py-2.5 bg-white/5 border border-white/5 rounded-md flex items-center cursor-pointer">
                          <svg className="h-4 w-4 mr-2 text-white/60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 5v14M5 12h14"/>
                          </svg>
                          <span className="text-sm text-white/80">Create New</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-span-4">
                      {/* Form builder preview */}
                      <div className="border border-white/5 rounded-lg p-6 bg-white/5">
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="text-white text-lg font-light">Client Intake Form</h3>
                          <div className="flex space-x-2">
                            <button className="px-3 py-1.5 bg-white/5 text-white/70 rounded-md hover:bg-white/10 transition-colors text-xs flex items-center">
                              <svg className="h-3.5 w-3.5 mr-1.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                              </svg>
                              Edit
                            </button>
                            <button className="px-3 py-1.5 bg-white/5 text-white/70 rounded-md hover:bg-white/10 transition-colors text-xs flex items-center">
                              <svg className="h-3.5 w-3.5 mr-1.5 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="18" cy="5" r="3"></circle>
                                <circle cx="6" cy="12" r="3"></circle>
                                <circle cx="18" cy="19" r="3"></circle>
                                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                              </svg>
                              Share
                            </button>
                          </div>
                        </div>
                        
                        {/* Form blocks preview with payment block being edited */}
                        <div className="space-y-4">
                          <div className="p-4 border border-white/5 rounded-lg bg-zinc-900/50">
                            <label className="block text-sm text-white/80 mb-2">Full Name</label>
                            <input type="text" className="w-full bg-zinc-900 border border-white/10 rounded p-2 text-white/80 text-sm" placeholder="John Smith" />
                          </div>
                          

                          <div className="p-4 border border-white/5 rounded-lg bg-zinc-900/50">
                            <label className="block text-sm text-white/80 mb-2">Project Requirements</label>
                            <textarea className="w-full bg-zinc-900 border border-white/10 rounded p-2 text-white/80 text-sm h-20 resize-none" placeholder="Please describe your project requirements..."></textarea>
                          </div>
                          
                          {/* Payment block - simplified unified version */}
                          <div className="p-4 border border-white/5 rounded-lg bg-zinc-900/60 relative">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center">
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10">
                                  <svg className="h-4 w-4 text-white/60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <path d="M16 10H8"></path>
                                    <path d="M12 16V8"></path>
                                  </svg>
                                </div>
                                <div>
                                  <div className="text-sm text-white/80">Payment Link</div>
                                  <div className="text-xs text-white/40">Secure checkout URL will be generated</div>
                                </div>
                              </div>
                              <div className="px-2 py-1 rounded text-xs text-white/60 bg-white/5 border border-white/10">
                                Active
                              </div>
                            </div>
                            
                            <div className="mt-4 pt-4 border-t border-white/5">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-white/40">Payment processed via secure gateway</span>
                                <div className="px-2 py-1 bg-white/10 text-white/80 rounded text-xs border border-white/10">
                                  Configure
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center mt-6">
                          <div className="text-xs text-white/40">All data is encrypted and securely stored</div>
                          <button className="px-4 py-2 bg-white/10 text-white rounded-md hover:bg-white/15 transition-colors text-sm flex items-center">
                            <svg className="h-4 w-4 mr-2 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                            Copy Form
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Tasks View - Calendar with meeting creation UI */}
                <div data-content="tasks" className="hidden">
                  <div className="grid grid-cols-4 gap-6">
                    <div className="col-span-3">
                      {/* Calendar header with view controls */}
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-light text-white">April 2025</h2>
                        <div className="flex space-x-2">
                          <button className="px-3 py-1.5 rounded-md text-xs bg-white/10 text-white">Today</button>
                          <button className="px-3 py-1.5 rounded-md text-xs text-white/60 hover:bg-white/5">Month</button>
                        </div>
                      </div>
                      
                      {/* Calendar grid */}
                      <div className="grid grid-cols-7 gap-2">
                        {/* Day labels */}
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                          <div key={day} className="text-center text-xs text-white/40 py-2">{day}</div>
                        ))}
                        
                        {/* Calendar cells */}
                        {[...Array(28)].map((_, i) => {
                          const hasEvent = [2, 7, 12, 15, 23].includes(i);
                          const isSelected = i === 10;
                          const isHighlighted = i >= 10 && i <= 12;
                          return (
                            <div 
                              key={i} 
                              className={`border ${isSelected ? 'border-white/20' : isHighlighted ? 'border-white/10' : 'border-white/5'} 
                                rounded-lg p-2 min-h-[80px] ${isSelected ? 'bg-white/10' : isHighlighted ? 'bg-white/5' : ''} 
                                hover:border-white/10 transition-colors`}
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className={`text-sm ${isSelected ? 'text-white' : isHighlighted ? 'text-white/80' : 'text-white/60'}`}>
                                  {i + 1}
                                </span>
                                {hasEvent && (
                                  <div className="h-1.5 w-1.5 rounded-full bg-white/40"></div>
                                )}
                              </div>
                              {i === 10 && (
                                <div className="mt-2 px-2 py-1 bg-white/10 text-white/80 text-xs rounded">
                                  Team meeting
                                </div>
                              )}
                              {i === 15 && (
                                <div className="mt-2 px-2 py-1 bg-white/5 text-white/60 text-xs rounded">
                                  Client call
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div className="col-span-1">
                      {/* Meeting creation panel */}
                      <div className="border border-white/5 rounded-lg p-4 bg-white/5">
                        <h3 className="text-white text-sm font-medium mb-3">Add New Meeting</h3>
                        
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Title</label>
                            <input 
                              type="text" 
                              defaultValue="Team meeting"
                              className="w-full bg-zinc-900 border border-white/10 rounded p-2 text-white/80 text-xs"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Date Range</label>
                            <div className="flex items-center text-xs text-white/80">
                              <div className="bg-zinc-900 border border-white/10 rounded p-2 flex-1">Apr 11 - Apr 13</div>
                              <div className="mx-2 text-white/40">•</div>
                              <div className="bg-zinc-900 border border-white/10 rounded p-2 w-16 text-center">3 days</div>
                            </div>
                          </div>
                          
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Time</label>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="bg-zinc-900 border border-white/10 rounded p-2 text-white/80 text-xs">
                                10:00 AM
                              </div>
                              <div className="bg-zinc-900 border border-white/10 rounded p-2 text-white/80 text-xs">
                                11:30 AM
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Participants</label>
                            <div className="flex -space-x-2 mb-2">
                              <div className="w-6 h-6 rounded-full bg-blue-900/50 border border-white/10 flex items-center justify-center text-[10px] text-white/90">JD</div>
                              <div className="w-6 h-6 rounded-full bg-purple-900/50 border border-white/10 flex items-center justify-center text-[10px] text-white/90">SL</div>
                              <div className="w-6 h-6 rounded-full bg-emerald-900/50 border border-white/10 flex items-center justify-center text-[10px] text-white/90">RW</div>
                            </div>
                            <div className="relative">
                              <input 
                                type="text" 
                                placeholder="Add participants..."
                                className="w-full bg-zinc-900 border border-white/10 rounded p-2 pr-8 text-white/80 text-xs"
                              />
                              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                <svg className="h-3.5 w-3.5 text-white/40" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M12 5v14M5 12h14"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Description</label>
                            <textarea
                              className="w-full bg-zinc-900 border border-white/10 rounded p-2 text-white/80 text-xs h-16 resize-none"
                              placeholder="Meeting agenda..."
                              defaultValue="Discuss project roadmap and upcoming milestones"
                            ></textarea>
                          </div>
                          
                          <div className="pt-2 flex justify-between">
                            <button className="px-3 py-1.5 bg-transparent text-white/60 rounded-md hover:bg-white/5 transition-colors text-xs">
                              Cancel
                            </button>
                            <button className="px-3 py-1.5 bg-white/10 text-white/80 rounded-md hover:bg-white/15 transition-colors text-xs border border-white/10">
                              Save Meeting
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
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
                  AI Intelligence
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

      {/* Benefits section - Scale AI monochrome style */}
      <section id="benefits" className="py-24 border-b border-white/5 relative overflow-hidden bg-black">
        {/* Animated modern futuristic vectors */}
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
              />
              <path 
                d="M0,350 C200,250 800,450 1000,350" 
                stroke="rgba(255,255,255,0.03)" 
                strokeWidth="0.5" 
                fill="none"
                className="dash-line"
                style={{animationDelay: '1s'}}
              />
            </svg>
          </div>
          
          {/* Data points */}
          <div className="absolute inset-0">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20%" cy="30%" r="1" fill="rgba(255,255,255,0.2)" className="pulse-animation" />
              <circle cx="80%" cy="70%" r="1" fill="rgba(255,255,255,0.2)" className="pulse-animation" style={{animationDelay: '0.5s'}} />
              <circle cx="60%" cy="60%" r="2" fill="rgba(255,255,255,0.1)" className="pulse-animation" />
              <circle cx="60%" cy="20%" r="1" fill="rgba(255,255,255,0.1)" className="pulse-animation" style={{animationDelay: '1s'}} />
            </svg>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 text-white">
              See how our platform benefits your practice
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              Explore real-world use cases and benefits for clinical operations
            </p>
          </div>
          
          {/* Benefit selector - Scale AI style */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { id: 'workflow', label: 'Intelligent Workflow', icon: <BrainCircuit className="h-4 w-4 mr-2" /> },
                { id: 'communication', label: 'Patient Communication', icon: <MessageSquare className="h-4 w-4 mr-2" /> },
                { id: 'forms', label: 'Document Automation', icon: <FileCheck className="h-4 w-4 mr-2" /> },
                { id: 'scheduling', label: 'Smart Scheduling', icon: <Calendar className="h-4 w-4 mr-2" /> },
                { id: 'compliance', label: 'HIPAA Compliance', icon: <Shield className="h-4 w-4 mr-2" /> }
              ].map((benefit) => (
                <button
                  key={benefit.id}
                  onClick={() => setActiveBenefit(benefit.id)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm ${
                    activeBenefit === benefit.id 
                    ? 'bg-white text-black' 
                    : 'bg-zinc-900 text-white/60 border border-white/10 hover:bg-zinc-800'
                  } transition-colors`}
                >
                  {benefit.icon}
                  {benefit.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-12 items-start">
            {/* Benefit demonstration - Scale AI style */}
            <div className="bg-zinc-950 p-6 md:p-8 rounded-lg border border-white/5 h-[400px] relative overflow-hidden w-full">
              {/* Animated subtle gradient outlines */}
              <div className="absolute inset-0 bg-white/5 opacity-5"></div>
              
              {activeBenefit === 'workflow' && (
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-light text-white mb-4">Intelligent Workflow</h3>
                  <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5">
                      <div className="flex items-center mb-2">
                        <Clock className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Automated Task Prioritization</span>
                      </div>
                      <p className="text-sm text-white/60 font-light">
                        Our platform automatically prioritizes tasks based on urgency, staff availability, and clinical importance.
                      </p>
                    </div>
                    
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5">
                      <div className="flex items-center mb-2">
                        <Users className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Smart Assignment</span>
                      </div>
                      <p className="text-sm text-white/60 font-light">
                        Tasks are intelligently assigned to the right staff member based on expertise and workload balance.
                      </p>
                    </div>
                    
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5">
                      <div className="flex items-center mb-2">
                        <BarChart className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Efficiency Analytics</span>
                      </div>
                      <p className="text-sm text-white/60 font-light">
                        Gain insights into operational performance with real-time analytics and suggestions for improvement.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeBenefit === 'communication' && (
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-light text-white mb-4">Patient Communication</h3>
                  <div className="flex-1 space-y-4 overflow-hidden">
                    <div className="bg-zinc-900/80 p-3 rounded-md border border-white/5">
                      <div className="flex items-start">
                        <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/90 border border-white/10 mr-3 mt-1">A</div>
                        <div className="flex-1">
                          <p className="text-sm text-white/80 font-light">
                            Hello Rebecca, I noticed your upcoming appointment with Dr. Miller. Would you like to complete your pre-visit forms now?
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end mb-4">
                      <div className="bg-white/10 px-3 py-2 rounded-md rounded-tr-none">
                        <p className="text-sm text-white/80 font-light">Yes, that would be helpful, thank you!</p>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-900/80 p-3 rounded-md border border-white/5">
                      <div className="flex items-start">
                        <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/90 border border-white/10 mr-3 mt-1">A</div>
                        <div className="flex-1">
                          <p className="text-sm text-white/80 font-light">
                            Great! I've sent the forms to your email and they're also available in your patient portal. Is there anything else I can help with?
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-center mt-8">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/60">Smart responses</span>
                        <span className="text-xs text-white/60">•</span>
                        <span className="text-xs text-white/60">Context awareness</span>
                        <span className="text-xs text-white/60">•</span>
                        <span className="text-xs text-white/60">Multi-channel</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeBenefit === 'forms' && (
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-light text-white mb-4">Document Automation</h3>
                  <div className="flex-1">
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5 mb-4">
                      <div className="flex items-center mb-3">
                        <File className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Intelligent Form Processing</span>
                      </div>
                      <div className="space-y-3">
                        <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-white/40 w-[85%]"></div>
                        </div>
                        <div className="flex justify-between text-xs text-white/40">
                          <span>Pre-filled from EMR data</span>
                          <span>85%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-zinc-900/50 p-3 rounded-md border border-white/5">
                        <FileText className="h-4 w-4 text-white/40 mb-2" />
                        <span className="text-xs text-white/60 block mb-1">Insurance Forms</span>
                        <span className="text-sm text-white/80">Auto-completed</span>
                      </div>
                      <div className="bg-zinc-900/50 p-3 rounded-md border border-white/5">
                        <FileCheck className="h-4 w-4 text-white/40 mb-2" />
                        <span className="text-xs text-white/60 block mb-1">Consent Forms</span>
                        <span className="text-sm text-white/80">Smart validation</span>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-white/80">Document Intelligence</span>
                        <span className="text-xs py-1 px-2 bg-white/10 rounded-full text-white/60">AI-powered</span>
                      </div>
                      <p className="text-sm text-white/60 font-light">
                        Automatically extract, categorize, and validate information from uploaded documents with 98% accuracy.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeBenefit === 'scheduling' && (
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-light text-white mb-4">Smart Scheduling</h3>
                  <div className="flex-1">
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 text-white/40 mr-2" />
                          <span className="text-sm text-white/80">Wednesday, June 12</span>
                        </div>
                        <div className="flex">
                          <ChevronLeft className="h-4 w-4 text-white/40" />
                          <ChevronRight className="h-4 w-4 text-white/40 ml-2" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center p-2 bg-white/5 rounded-md">
                          <div className="w-8 text-xs text-white/60">9:00</div>
                          <div className="flex-1 px-2 py-1 bg-white/10 rounded text-xs text-white/80">
                            Dr. Johnson - Patient Consultation
                          </div>
                        </div>
                        <div className="flex items-center p-2">
                          <div className="w-8 text-xs text-white/60">10:00</div>
                          <div className="flex-1 px-2 py-1 bg-white/5 rounded text-xs text-white/60 border border-dashed border-white/10">
                            Available
                          </div>
                        </div>
                        <div className="flex items-center p-2 bg-white/5 rounded-md">
                          <div className="w-8 text-xs text-white/60">11:00</div>
                          <div className="flex-1 px-2 py-1 bg-white/10 rounded text-xs text-white/80">
                            Dr. Miller - Follow-up
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5">
                      <div className="flex items-center mb-2">
                        <Sparkles className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Intelligent Optimization</span>
                      </div>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                          <span className="text-xs text-white/60 font-light">Staff availability prediction</span>
                        </li>
                        <li className="flex items-start">
                          <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                          <span className="text-xs text-white/60 font-light">Procedure duration modeling</span>
                        </li>
                        <li className="flex items-start">
                          <div className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-white/40"></div>
                          <span className="text-xs text-white/60 font-light">Automatic conflict resolution</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
              
              {activeBenefit === 'compliance' && (
                <div className="h-full flex flex-col">
                  <h3 className="text-xl font-light text-white mb-4">HIPAA Compliance</h3>
                  <div className="flex-1">
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5 mb-4">
                      <div className="flex items-center mb-3">
                        <Shield className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Protected Health Information</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-green-500/20 flex items-center justify-center mr-2">
                            <Check className="h-2 w-2 text-green-400" />
                          </div>
                          <span className="text-xs text-white/60">End-to-end encryption</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-green-500/20 flex items-center justify-center mr-2">
                            <Check className="h-2 w-2 text-green-400" />
                          </div>
                          <span className="text-xs text-white/60">Role-based access control</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-green-500/20 flex items-center justify-center mr-2">
                            <Check className="h-2 w-2 text-green-400" />
                          </div>
                          <span className="text-xs text-white/60">Audit logging</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5 mb-4">
                      <div className="flex items-center mb-3">
                        <Lock className="h-4 w-4 text-white/40 mr-2" />
                        <span className="text-sm text-white/80">Security Compliance</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-white/60">Data encryption</span>
                          <span className="text-xs text-white/80">100%</span>
                        </div>
                        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-green-400/40 w-full"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-white/60">Access authorization</span>
                        <span className="text-xs text-white/80">100%</span>
                      </div>
                      <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-green-400/40 w-full"></div>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-900/50 p-4 rounded-md border border-white/5">
                      <p className="text-xs text-white/60 italic">
                        "Our platform maintains BAA agreements and ensures all systems are continuously updated to meet and exceed HIPAA Security and Privacy Rule requirements."
                      </p>
                    </div>
                  </div>
                </div>
              )}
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
              How our platform works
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
                        Our platform is designed with security as its foundation. Patient data is protected with end-to-end encryption and advanced access controls that exceed healthcare industry standards.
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
              Transform your clinical operations
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              Join the growing network of modern practices using our platform
            </p>
          </div>
          
          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6 mb-10">
            <a 
              href="#" 
              className="px-8 py-4 bg-white text-black hover:bg-white/90 transition-colors duration-200 rounded-md text-sm font-medium flex items-center gap-2"
            >
              <ArrowRight size={16} />
              <span>Get started</span>
            </a>
            
            <a 
              href="#" 
              className="px-8 py-4 bg-transparent text-white border border-white/10 hover:bg-white/5 transition-colors duration-200 rounded-md text-sm font-medium"
            >
              Request a demo
            </a>
          </div>
          
          {/* Stats */}
          <div className="mt-16 pt-16 border-t border-white/5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-white mb-2">98%</div>
                <p className="text-sm text-white/60">Time saved on admin tasks</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-white mb-2">24/7</div>
                <p className="text-sm text-white/60">Patient accessibility</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-white mb-2">100%</div>
                <p className="text-sm text-white/60">HIPAA compliant</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-white mb-2">30+</div>
                <p className="text-sm text-white/60">EHR integrations</p>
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
                <div className="text-xl glioth-logo">Assistant</div>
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
              © 2025 Assistant. All rights reserved.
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