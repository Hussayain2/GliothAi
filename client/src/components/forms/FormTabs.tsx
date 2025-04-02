import { FormType } from "@/hooks/useForms";

interface FormTabsProps {
  activeTab: FormType;
  onTabChange: (tab: FormType) => void;
}

export default function FormTabs({ activeTab, onTabChange }: FormTabsProps) {
  return (
    <div className="border-b border-gray-200">
      <nav className="flex -mb-px px-4" aria-label="Tabs">
        <a 
          href="#" 
          className={`border-b-2 whitespace-nowrap py-3 px-3 text-sm font-medium ${
            activeTab === 'all' 
              ? 'border-primary-500 text-primary-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
          onClick={(e) => {
            e.preventDefault();
            onTabChange('all');
          }}
        >
          All Documents
        </a>
        
        <a 
          href="#" 
          className={`border-b-2 whitespace-nowrap py-3 px-3 text-sm font-medium ${
            activeTab === 'invoice' 
              ? 'border-primary-500 text-primary-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
          onClick={(e) => {
            e.preventDefault();
            onTabChange('invoice');
          }}
        >
          Invoices
        </a>
        
        <a 
          href="#" 
          className={`border-b-2 whitespace-nowrap py-3 px-3 text-sm font-medium ${
            activeTab === 'form' 
              ? 'border-primary-500 text-primary-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
          onClick={(e) => {
            e.preventDefault();
            onTabChange('form');
          }}
        >
          Forms
        </a>
        
        <a 
          href="#" 
          className={`border-b-2 whitespace-nowrap py-3 px-3 text-sm font-medium ${
            activeTab === 'template' 
              ? 'border-primary-500 text-primary-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
          onClick={(e) => {
            e.preventDefault();
            onTabChange('template');
          }}
        >
          Templates
        </a>
      </nav>
    </div>
  );
}
