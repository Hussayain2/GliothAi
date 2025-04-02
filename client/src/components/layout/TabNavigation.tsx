import { Link, useLocation } from "wouter";

export default function TabNavigation() {
  const [location] = useLocation();
  
  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-4 flex h-12">
        <Link href="/assistant">
          <a className={`px-4 inline-flex items-center h-full border-b-2 font-medium text-sm ${isActive('/assistant') ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            AI Assistant
          </a>
        </Link>
        
        <Link href="/conversations">
          <a className={`px-4 inline-flex items-center h-full border-b-2 font-medium text-sm ${isActive('/conversations') ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            Conversations
          </a>
        </Link>
        
        <Link href="/forms">
          <a className={`px-4 inline-flex items-center h-full border-b-2 font-medium text-sm ${isActive('/forms') ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            Forms & Invoices
          </a>
        </Link>
        
        <Link href="/tasks">
          <a className={`px-4 inline-flex items-center h-full border-b-2 font-medium text-sm ${isActive('/tasks') ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            Tasks & Calendar
          </a>
        </Link>
      </div>
    </div>
  );
}
