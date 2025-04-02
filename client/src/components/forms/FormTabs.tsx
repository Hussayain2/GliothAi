import { FormType } from "@/hooks/useForms";

interface FormTabsProps {
  activeTab: FormType;
  onTabChange: (tab: FormType) => void;
}

export default function FormTabs({ activeTab, onTabChange }: FormTabsProps) {
  return (
    <div className="border-b border-white/5">
      <nav className="flex px-4" aria-label="Tabs">
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'all' 
              ? 'text-white border-b border-white/60' 
              : 'text-white/50 hover:text-white/80'
          }`}
          onClick={() => onTabChange('all')}
        >
          All Documents
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'invoice' 
              ? 'text-white border-b border-white/60' 
              : 'text-white/50 hover:text-white/80'
          }`}
          onClick={() => onTabChange('invoice')}
        >
          Invoices
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'form' 
              ? 'text-white border-b border-white/60' 
              : 'text-white/50 hover:text-white/80'
          }`}
          onClick={() => onTabChange('form')}
        >
          Forms
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'template' 
              ? 'text-white border-b border-white/60' 
              : 'text-white/50 hover:text-white/80'
          }`}
          onClick={() => onTabChange('template')}
        >
          Templates
        </button>
      </nav>
    </div>
  );
}
