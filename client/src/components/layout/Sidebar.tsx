import { Link, useLocation } from "wouter";
import { useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { 
  MessageSquare, 
  FileText, 
  Calendar, 
  Settings,
  Sparkles,
  Clock,
  BellRing,
  Zap,
  FileIcon
} from "lucide-react";

export default function Sidebar() {
  const [location] = useLocation();
  const { currentUser } = useContext(AppContext);
  
  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <aside className="w-60 bg-zinc-950 h-full flex flex-col border-r border-white/5">
      {/* Logo and app name */}
      <div className="p-5">
        <div className="flex items-center">
          <span className="text-xl glioth-logo">Assistant</span>
        </div>
        <div className="text-xs text-white/40 mt-1">AI Interface</div>
      </div>
      
      {/* Navigation links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto scale-transition">
        <Link href="/assistant">
          <div className={`flex items-center px-3 py-2 text-sm ${
            isActive('/assistant') 
              ? 'bg-white/10 text-white font-light' 
              : 'text-white/60 hover:bg-white/5 hover:text-white/80'
            } transition-colors duration-200 rounded-md`}>
            <Sparkles className="h-4 w-4 mr-2.5 opacity-70" />
            <span>AI</span>
          </div>
        </Link>
        
        <Link href="/conversations">
          <div className={`flex items-center px-3 py-2 text-sm ${
            isActive('/conversations') 
              ? 'bg-white/10 text-white font-light' 
              : 'text-white/60 hover:bg-white/5 hover:text-white/80'
            } transition-colors duration-200 rounded-md`}>
            <MessageSquare className="h-4 w-4 mr-2.5 opacity-70" />
            <span>Conversations</span>
          </div>
        </Link>
        
        <Link href="/forms">
          <div className={`flex items-center px-3 py-2 text-sm ${
            isActive('/forms') 
              ? 'bg-white/10 text-white font-light' 
              : 'text-white/60 hover:bg-white/5 hover:text-white/80'
            } transition-colors duration-200 rounded-md`}>
            <FileText className="h-4 w-4 mr-2.5 opacity-70" />
            <span>Forms</span>
          </div>
        </Link>
        
        <Link href="/tasks">
          <div className={`flex items-center px-3 py-2 text-sm ${
            isActive('/tasks') 
              ? 'bg-white/10 text-white font-light' 
              : 'text-white/60 hover:bg-white/5 hover:text-white/80'
            } transition-colors duration-200 rounded-md`}>
            <Calendar className="h-4 w-4 mr-2.5 opacity-70" />
            <span>Tasks</span>
          </div>
        </Link>
        
        <div className="pt-5 mt-5 border-t border-white/5">
          <h3 className="text-xs text-white/40 font-light mb-3 px-3">
            Feed
          </h3>
          
          {/* AI Chat Preview */}
          <Link href="/assistant">
            <div className="flex items-center px-3 py-2 text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors duration-200 cursor-pointer rounded-md">
              <Sparkles className="h-4 w-4 mr-2.5 opacity-70" />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">Data analysis question</div>
                <div className="text-xs text-white/40 truncate">How to visualize results?</div>
              </div>
            </div>
          </Link>
          
          {/* Recent Conversation */}
          <Link href="/conversations">
            <div className="flex items-center px-3 py-2 text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors duration-200 cursor-pointer rounded-md">
              <MessageSquare className="h-4 w-4 mr-2.5 opacity-70" />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">Marketing Team</div>
                <div className="text-xs text-white/40 truncate">New campaign draft</div>
              </div>
            </div>
          </Link>
          
          {/* Recent Form */}
          <Link href="/forms">
            <div className="flex items-center px-3 py-2 text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors duration-200 cursor-pointer rounded-md">
              <FileText className="h-4 w-4 mr-2.5 opacity-70" />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">Feedback Survey</div>
                <div className="text-xs text-white/40 truncate">5 new responses</div>
              </div>
            </div>
          </Link>
          
          {/* Upcoming Task */}
          <Link href="/tasks">
            <div className="flex items-center px-3 py-2 text-white/60 hover:text-white/80 hover:bg-white/5 transition-colors duration-200 cursor-pointer rounded-md">
              <Calendar className="h-4 w-4 mr-2.5 opacity-70" />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">Team meeting</div>
                <div className="text-xs text-white/40 truncate">Today at 2:00 PM</div>
              </div>
            </div>
          </Link>
        </div>
      </nav>
      
      {/* User profile */}
      <div className="p-3 mx-3 my-2 border-t border-white/5">
        <div className="flex items-center">
          <div className="w-7 h-7 rounded-full bg-white/10 border border-white/5 flex items-center justify-center text-xs text-white/70">
            {currentUser?.avatarInitials}
          </div>
          <div className="ml-2.5">
            <div className="text-sm font-light text-white">{currentUser?.displayName}</div>
            <div className="text-xs text-white/40">{currentUser?.email}</div>
          </div>
          <Link href="/settings">
            <button className="ml-auto text-white/40 hover:text-white/80 transition-colors">
              <Settings className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </aside>
  );
}
