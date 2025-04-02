import { useState, FormEvent, ChangeEvent } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { TypeAnimation } from 'react-type-animation';
import { PlusCircle } from "lucide-react";

// Define message types for the chatbot demo
interface DemoMessage {
  role: 'user' | 'ai';
  content: string;
  list?: string[];
  followup?: string;
}

// State definition
interface DemoState {
  selectedOption: string;
  userInput: string;
  messages: DemoMessage[];
}

export default function Landing() {
  // Demo conversation state
  const [demoState, setDemoState] = useState<DemoState>({
    selectedOption: '',
    userInput: '',
    messages: [
      {
        role: 'ai',
        content: "Hello! I'm Glioth, your clinic's AI interface. Here's what's happening today:",
        list: [
          "Two patient messages marked urgent require your attention",
          "Three insurance forms need verification by 5:00 PM",
          "Dr. Johnson's schedule has two appointment conflicts"
        ],
        followup: "How would you like me to assist?"
      }
    ]
  });
  
  // Add a new message to the conversation
  const addMessage = (role: 'user' | 'ai', content: string, list: string[] = [], followup: string = "") => {
    setDemoState(prev => ({
      ...prev,
      messages: [...prev.messages, { role, content, list, followup }]
    }));
  };
  
  // Handle demo option selection
  const handleOptionSelect = (option: string) => {
    setDemoState(prev => ({
      ...prev,
      selectedOption: option
    }));
    
    // Add user selection as message
    addMessage('user', option);
    
    // Simulate AI response based on selection
    setTimeout(() => {
      if (option === "Handle urgent messages") {
        addMessage(
          'ai',
          "I've reviewed the urgent messages. Here's a summary:",
          [
            "Lucy Smith (patient #1845) is reporting increased pain after yesterday's procedure",
            "Michael Johnson (patient #2156) is requesting a medication refill urgently"
          ],
          "Would you like me to draft responses or schedule follow-up calls?"
        );
      } else if (option === "Verify insurance forms") {
        addMessage(
          'ai',
          "I've prepared the insurance verification forms that need review:",
          [
            "BlueCross claim #45621 for patient Sarah Williams",
            "Medicare claim #78932 for patient Robert Davis",
            "Aetna claim #36541 for patient Jennifer Martinez"
          ],
          "Should I highlight any missing information in these forms?"
        );
      } else if (option === "Resolve schedule conflicts") {
        addMessage(
          'ai',
          "I've identified the following schedule conflicts for Dr. Johnson:",
          [
            "10:30 AM - overlapping appointments with patients #4512 and #6723",
            "2:15 PM - double-booked consultation with referring physician"
          ],
          "Would you like me to suggest alternative time slots?"
        );
      }
    }, 800);
  };
  
  // Handle user input in demo
  const handleDemoInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDemoState(prev => ({
      ...prev,
      userInput: e.target.value
    }));
  };
  
  // Handle user input submission
  const handleDemoInputSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!demoState.userInput.trim()) return;
    
    const userMessage = demoState.userInput;
    
    addMessage('user', userMessage);
    
    // Clear input
    setDemoState(prev => ({
      ...prev,
      userInput: ''
    }));
    
    // Simulate AI response
    setTimeout(() => {
      addMessage(
        'ai',
        "I understand your request. Let me help you with that.",
        [
          "I've added this to your task list",
          "Would you like me to notify the relevant staff members?"
        ],
        "Is there anything else you'd like me to do?"
      );
    }, 800);
  };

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
        
        {/* First 3D Cube - upper left */}
        <div className="absolute left-[10%] top-[20%] opacity-[0.3] float-animation" style={{animationDuration: '25s'}}>
          <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="cubeShadow">
                <feDropShadow dx="3" dy="5" stdDeviation="4" floodOpacity="0.3" />
              </filter>
              <pattern id="gridPattern" width="10" height="10" patternUnits="userSpaceOnUse">
                <rect width="10" height="10" fill="none" />
                <path d="M 2,5 L 8,5 M 5,2 L 5,8" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
              </pattern>
            </defs>
            
            <g className="spin-animation" style={{transformOrigin: 'center', animationDuration: '30s'}}>
              {/* Front face of cube */}
              <polygon points="50,50 150,50 150,150 50,150" fill="url(#gridPattern)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" filter="url(#cubeShadow)" />
              
              {/* Top face of cube */}
              <polygon points="30,30 130,30 150,50 50,50" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" filter="url(#cubeShadow)" />
              
              {/* Right side face of cube */}
              <polygon points="150,50 170,30 170,130 150,150" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" filter="url(#cubeShadow)" />
            </g>
          </svg>
        </div>
        
        {/* Second 3D Cube - bottom right */}
        <div className="absolute right-[15%] bottom-[15%] opacity-[0.3] float-animation" style={{animationDuration: '35s', animationDelay: '2s'}}>
          <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g className="spin-animation" style={{transformOrigin: 'center', animationDuration: '40s', animationDirection: 'reverse'}}>
              {/* Front face of cube */}
              <polygon points="50,50 150,50 150,150 50,150" fill="url(#gridPattern)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" filter="url(#cubeShadow)" />
              
              {/* Top face of cube */}
              <polygon points="30,30 130,30 150,50 50,50" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" filter="url(#cubeShadow)" />
              
              {/* Right side face of cube */}
              <polygon points="150,50 170,30 170,130 150,150" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" filter="url(#cubeShadow)" />
            </g>
          </svg>
        </div>
        
        {/* Extremely minimal main content container - Scale AI style */}
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          {/* Ultra-minimalist heading with benefits as revolving text - Scale AI style */}
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-center leading-[1.1] mb-8 text-white">
            <span className="glioth-logo">Glioth</span> <span className="text-white/80">
              <TypeAnimation
                sequence={[
                  'save time with intelligent workflow',
                  2000,
                  'reduce errors with AI assistance',
                  2000,
                  'streamline clinical communications',
                  2000,
                  'optimize resource allocation',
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
            Not a tool powered by AI, but the AI interface itself. Glioth streamlines clinical workflows through natural conversation.
          </p>
          
          {/* ChatGPT-inspired action buttons - exact style match */}
          <div className="flex flex-col sm:flex-row gap-2 justify-center mb-20">
            <Link href="/assistant">
              <Button 
                className="w-full sm:w-auto h-10 px-4 bg-white text-black hover:bg-white/95 border-0 rounded-md transition-colors"
              >
                <span className="font-normal text-sm">Try Glioth</span>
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
              <div className="text-xs text-white/40 font-extralight">glioth.ai/assistant</div>
              <div className="w-4"></div>
            </div>
            
            {/* Console grid */}
            <div className="grid grid-cols-12">
              {/* Sidebar - more minimal like Scale AI */}
              <div className="col-span-2 border-r border-white/5 py-4 px-2 bg-zinc-950">
                <div className="space-y-1">
                  <div 
                    className="py-2 px-3 rounded-md text-sm font-light bg-white/5 text-white"
                  >
                    Assistant
                  </div>
                  <div 
                    className="py-2 px-3 rounded-md text-sm font-light text-white/50 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Forms
                  </div>
                  <div 
                    className="py-2 px-3 rounded-md text-sm font-light text-white/50 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Tasks
                  </div>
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
                <div className="mb-6 h-[300px] overflow-y-auto" style={{ scrollBehavior: 'smooth' }}>
                  {demoState.messages.map((message, index) => (
                    <div key={index} className={`flex items-start gap-4 mb-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
                      {message.role === 'ai' && (
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/90 border border-white/10">G</div>
                      )}
                      <div className={`flex-1 ${message.role === 'user' ? 'max-w-md ml-12' : 'max-w-3xl'}`}>
                        <div className={`p-4 rounded-lg ${
                          message.role === 'ai' 
                            ? 'bg-zinc-900 border border-white/5 rounded-tl-none text-white/90' 
                            : 'bg-white/10 border border-white/5 rounded-tr-none text-white/90'
                        }`}>
                          <p className="leading-relaxed font-light">{message.content}</p>
                          
                          {message.list && message.list.length > 0 && (
                            <ul className="mt-3 space-y-2.5">
                              {message.list.map((item, i) => (
                                <li key={i} className="flex items-start">
                                  <div className="mr-2 mt-1 h-1 w-1 rounded-full bg-white/40"></div>
                                  <span className="text-white/80 font-light">{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          
                          {message.followup && (
                            <p className="mt-3 font-light">{message.followup}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Response options */}
                  {demoState.messages.length === 1 && (
                    <div className="ml-12 flex flex-wrap gap-2 mb-6">
                      {["Handle urgent messages", "Verify insurance forms", "Resolve schedule conflicts"].map((option) => (
                        <div 
                          key={option}
                          onClick={() => handleOptionSelect(option)}
                          className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-xs text-white/70 hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Input area */}
                <form onSubmit={handleDemoInputSubmit} className="relative">
                  <input 
                    type="text" 
                    placeholder="Message Glioth..."
                    className="w-full bg-zinc-900 border border-white/5 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-white/20 placeholder:text-white/30 font-light"
                    value={demoState.userInput}
                    onChange={handleDemoInputChange}
                  />
                  <button 
                    type="submit"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                  >
                    <PlusCircle className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple footer */}
      <footer className="py-8 border-t border-white/5 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Glioth AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}