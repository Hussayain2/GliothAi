import { FormType } from "@/hooks/useForms";

interface FormTabsProps {
  activeTab: FormType;
  onTabChange: (tab: FormType) => void;
}

export default function FormTabs({ activeTab, onTabChange }: FormTabsProps) {
  return (
    <div className="border-b border-border/30">
      <nav className="flex px-4" aria-label="Tabs">
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'all' 
              ? 'text-primary border-b border-primary' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
          onClick={() => onTabChange('all')}
        >
          All Documents
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'invoice' 
              ? 'text-primary border-b border-primary' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
          onClick={() => onTabChange('invoice')}
        >
          Invoices
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'form' 
              ? 'text-primary border-b border-primary' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
          onClick={() => onTabChange('form')}
        >
          Forms
        </button>
        
        <button 
          className={`whitespace-nowrap py-3 px-3 text-sm transition-colors duration-150 ${
            activeTab === 'template' 
              ? 'text-primary border-b border-primary' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
          onClick={() => onTabChange('template')}
        >
          Templates
        </button>
      </nav>
    </div>
  );
}
