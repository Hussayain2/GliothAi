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
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-light text-white/90">Forms & Invoices</h2>
          <div className="flex space-x-2">
            <button 
              className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 text-white/40 hover:text-white/70 transition-colors duration-200 rounded-md text-xs font-light"
            >
              <Filter className="h-3.5 w-3.5" />
              Filter
            </button>
            <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 transition-colors duration-200 rounded-md text-white/40 hover:text-white/70 text-xs font-light">
              <Plus className="h-3.5 w-3.5" />
              Create New
            </button>
          </div>
        </div>
        
        {/* Tabs */}
        <FormTabs activeTab={activeType} onTabChange={setActiveType} />
        
        {/* Document list */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="border border-white/5 rounded-lg overflow-hidden bg-black">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <Skeleton className="h-5 w-5 rounded-md bg-zinc-900 mr-1.5" />
                        <Skeleton className="h-5 w-28 rounded-md bg-zinc-900" />
                      </div>
                      <Skeleton className="h-5 w-14 rounded-md bg-zinc-900" />
                    </div>
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-16 rounded-md bg-zinc-900" />
                        <Skeleton className="h-4 w-24 rounded-md bg-zinc-900" />
                      </div>
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-16 rounded-md bg-zinc-900" />
                        <Skeleton className="h-4 w-24 rounded-md bg-zinc-900" />
                      </div>
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-16 rounded-md bg-zinc-900" />
                        <Skeleton className="h-4 w-24 rounded-md bg-zinc-900" />
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-white/5 bg-zinc-950 px-4 py-3 flex justify-between items-center">
                    <Skeleton className="h-4 w-32 rounded-md bg-zinc-900" />
                    <div className="flex space-x-2">
                      <Skeleton className="h-6 w-6 rounded-md bg-zinc-900" />
                      <Skeleton className="h-6 w-6 rounded-md bg-zinc-900" />
                    </div>
                  </div>
                </div>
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
                <div className="bg-zinc-950 border border-white/5 p-4 rounded-full inline-flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-white/30" />
                </div>
                <h3 className="text-lg font-light text-white/80 mb-1">No documents found</h3>
                <p className="text-sm text-white/40 font-light mb-4">
                  {activeType === 'all' 
                    ? 'Create new documents by clicking the "Create New" button.'
                    : `No ${activeType}s found. Create a new one or switch categories.`
                  }
                </p>
                <button className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 transition-colors duration-200 rounded-md text-white/40 hover:text-white/70 text-xs font-light">
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  Create Document
                </button>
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
