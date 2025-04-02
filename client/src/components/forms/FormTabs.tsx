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
          className={`whitespace-nowrap py-3 px-3 text-sm font-light transition-colors duration-150 ${
            activeTab === 'all' 
              ? 'text-white/90 border-b border-white/40' 
              : 'text-white/40 hover:text-white/70'
          }`}
          onClick={() => onTabChange('all')}
        >
          All Documents
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm font-light transition-colors duration-150 ${
            activeTab === 'invoice' 
              ? 'text-white/90 border-b border-white/40' 
              : 'text-white/40 hover:text-white/70'
          }`}
          onClick={() => onTabChange('invoice')}
        >
          Invoices
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm font-light transition-colors duration-150 ${
            activeTab === 'form' 
              ? 'text-white/90 border-b border-white/40' 
              : 'text-white/40 hover:text-white/70'
          }`}
          onClick={() => onTabChange('form')}
        >
          Forms
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm font-light transition-colors duration-150 ${
            activeTab === 'template' 
              ? 'text-white/90 border-b border-white/40' 
              : 'text-white/40 hover:text-white/70'
          }`}
          onClick={() => onTabChange('template')}
        >
          Templates
        </button>
      </nav>
    </div>
  );
}
