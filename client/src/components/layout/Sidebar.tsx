import { Link, useLocation } from "wouter";
import { useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { 
  MessageSquare, 
  FileText, 
  Calendar, 
  Settings,
  Sparkles
} from "lucide-react";

export default function Sidebar() {
  const [location] = useLocation();
  const { currentUser } = useContext(AppContext);
  
  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <aside className="w-64 bg-sidebar dark:bg-sidebar h-full flex flex-col border-0 shadow-sm">
      {/* Logo and app name */}
      <div className="p-6">
        <div className="flex items-center">
          <span className="text-xl font-semibold text-foreground">Glioth</span>
        </div>
        <div className="text-xs text-muted-foreground mt-1">AI Interface</div>
      </div>
      
      {/* Navigation links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto scale-transition">
        <Link href="/assistant">
          <div className={`flex items-center px-3 py-2.5 text-foreground ${isActive('/assistant') ? 'bg-muted font-medium' : 'hover:bg-muted/50'} sidebar-link transition-colors duration-200`}>
            <Sparkles className="h-4 w-4 mr-3 sidebar-icon opacity-70" />
            <span>AI</span>
          </div>
        </Link>
        
        <Link href="/conversations">
          <div className={`flex items-center px-3 py-2.5 text-foreground ${isActive('/conversations') ? 'bg-muted font-medium' : 'hover:bg-muted/50'} sidebar-link transition-colors duration-200`}>
            <MessageSquare className="h-4 w-4 mr-3 sidebar-icon opacity-70" />
            <span>Conversations</span>
          </div>
        </Link>
        
        <Link href="/forms">
          <div className={`flex items-center px-3 py-2.5 text-foreground ${isActive('/forms') ? 'bg-muted font-medium' : 'hover:bg-muted/50'} sidebar-link transition-colors duration-200`}>
            <FileText className="h-4 w-4 mr-3 sidebar-icon opacity-70" />
            <span>Forms</span>
          </div>
        </Link>
        
        <Link href="/tasks">
          <div className={`flex items-center px-3 py-2.5 text-foreground ${isActive('/tasks') ? 'bg-muted font-medium' : 'hover:bg-muted/50'} sidebar-link transition-colors duration-200`}>
            <Calendar className="h-4 w-4 mr-3 sidebar-icon opacity-70" />
            <span>Tasks</span>
          </div>
        </Link>
        
        <div className="pt-6 mt-6 border-t border-border/30">
          <h3 className="text-xs font-medium text-muted-foreground mb-3 px-3">
            Recent
          </h3>
          
          <div className="flex items-center px-3 py-2 text-foreground hover:bg-muted/50 sidebar-link transition-colors duration-200 cursor-pointer">
            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs opacity-70 mr-3">
              L
            </div>
            <span className="text-sm">Lucy Smith</span>
          </div>
          
          <div className="flex items-center px-3 py-2 text-foreground hover:bg-muted/50 sidebar-link transition-colors duration-200 cursor-pointer">
            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs opacity-70 mr-3">
              D
            </div>
            <span className="text-sm">David Johnson</span>
          </div>
          
          <div className="flex items-center px-3 py-2 text-foreground hover:bg-muted/50 sidebar-link transition-colors duration-200 cursor-pointer">
            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs opacity-70 mr-3">
              M
            </div>
            <span className="text-sm">Maria Garcia</span>
          </div>
        </div>
      </nav>
      
      {/* User profile */}
      <div className="p-4 mx-3 my-2">
        <div className="flex items-center">
          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs opacity-70">
            {currentUser?.avatarInitials}
          </div>
          <div className="ml-3">
            <div className="text-sm font-medium text-foreground">{currentUser?.displayName}</div>
            <div className="text-xs text-muted-foreground">{currentUser?.email}</div>
          </div>
          <Link href="/settings">
            <button className="ml-auto text-muted-foreground hover:text-foreground transition-colors">
              <Settings className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </aside>
  );
}
