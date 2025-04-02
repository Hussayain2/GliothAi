import { useState } from "react";
import FormCard from "../components/forms/FormCard";
import FormTabs from "../components/forms/FormTabs";
import { useForms, FormType } from "@/hooks/useForms";
import { Form } from "@shared/schema";
import { 
  Filter, 
  Plus 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Forms() {
  const {
    forms,
    activeType,
    setActiveType,
    isLoading,
    error
  } = useForms();

  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-background text-foreground">
        <div className="p-4 border-b border-border/30 flex justify-between items-center">
          <h2 className="text-lg font-medium text-foreground">Forms & Invoices</h2>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1.5"
            >
              <Filter className="h-4 w-4 opacity-70" />
              Filter
            </Button>
            <Button variant="secondary" className="flex items-center gap-1.5">
              <Plus className="h-4 w-4" />
              Create New
            </Button>
          </div>
        </div>
        
        {/* Tabs */}
        <FormTabs activeTab={activeType} onTabChange={setActiveType} />
        
        {/* Document list */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-64 w-full rounded-lg" />
              ))}
            </div>
          ) : forms && forms.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {forms.map(form => (
                <FormCard key={form.id} form={form} />
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center p-6">
                <div className="bg-muted/40 p-4 rounded-full inline-flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground">No documents found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {activeType === 'all' 
                    ? 'Create new documents by clicking the "Create New" button.'
                    : `No ${activeType}s found. Create a new one or switch categories.`
                  }
                </p>
                <Button variant="secondary" className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Document
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Import without destructuring to avoid circular dependency
import { FileText } from "lucide-react";
