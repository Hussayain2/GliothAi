import { Link, useLocation } from "wouter";
import { useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { 
  BrainCircuit, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Settings
} from "lucide-react";

export default function Sidebar() {
  const [location] = useLocation();
  const { currentUser } = useContext(AppContext);
  
  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Logo and app name */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-semibold text-lg">G</span>
          </div>
          <span className="ml-2 text-xl font-semibold text-gray-800">Glioth</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">AI-Powered Workspace</div>
      </div>
      
      {/* Navigation links */}
      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">
        <Link href="/assistant">
          <a className={`flex items-center px-3 py-2 text-gray-700 rounded-lg ${isActive('/assistant') ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'} sidebar-link`}>
            <BrainCircuit className="h-5 w-5 mr-3 sidebar-icon" />
            <span>AI Assistant</span>
          </a>
        </Link>
        
        <Link href="/conversations">
          <a className={`flex items-center px-3 py-2 text-gray-700 rounded-lg ${isActive('/conversations') ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'} sidebar-link`}>
            <MessageSquare className="h-5 w-5 mr-3 sidebar-icon" />
            <span>Conversations</span>
          </a>
        </Link>
        
        <Link href="/forms">
          <a className={`flex items-center px-3 py-2 text-gray-700 rounded-lg ${isActive('/forms') ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'} sidebar-link`}>
            <FileText className="h-5 w-5 mr-3 sidebar-icon" />
            <span>Forms & Invoices</span>
          </a>
        </Link>
        
        <Link href="/tasks">
          <a className={`flex items-center px-3 py-2 text-gray-700 rounded-lg ${isActive('/tasks') ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'} sidebar-link`}>
            <Calendar className="h-5 w-5 mr-3 sidebar-icon" />
            <span>Tasks & Calendar</span>
          </a>
        </Link>
        
        <div className="pt-4 border-t border-gray-200 mt-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
            Recent Contacts
          </h3>
          
          <a href="#" className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg sidebar-link">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-medium mr-3">
              L
            </div>
            <span>Lucy Smith</span>
          </a>
          
          <a href="#" className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg sidebar-link">
            <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-medium mr-3">
              D
            </div>
            <span>David Johnson</span>
          </a>
          
          <a href="#" className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg sidebar-link">
            <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-medium mr-3">
              M
            </div>
            <span>Maria Garcia</span>
          </a>
        </div>
      </nav>
      
      {/* User profile */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-full bg-${currentUser?.avatarBg} text-primary-700 flex items-center justify-center font-medium`}>
            {currentUser?.avatarInitials}
          </div>
          <div className="ml-3">
            <div className="text-sm font-medium text-gray-700">{currentUser?.displayName}</div>
            <div className="text-xs text-gray-500">{currentUser?.email}</div>
          </div>
          <button className="ml-auto text-gray-400 hover:text-gray-500">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
