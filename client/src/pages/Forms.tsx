import { useState } from "react";
import FormCard from "../components/forms/FormCard";
import FormTabs from "../components/forms/FormTabs";
import FormBuilder from "../components/forms/FormBuilder";
import TemplateGallery from "../components/forms/TemplateGallery";
import { useForms, FormType } from "@/hooks/useForms";
import { Form, InsertForm } from "@shared/schema";
import { 
  Filter, 
  Plus, 
  FileText,
  File,
  FileSpreadsheet,
  Layout,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Form as FormProvider, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertFormSchema } from "@shared/schema";
import { z } from "zod";

export default function Forms() {
  const {
    forms,
    activeType,
    setActiveType,
    isLoading,
    error,
    createForm
  } = useForms();
  
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [formBuilderVisible, setFormBuilderVisible] = useState(false);
  const [formTemplateVisible, setFormTemplateVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Form | null>(null);
  
  // Form validation schema with additional validation
  const formSchema = insertFormSchema.extend({
    title: z.string().min(1, "Title is required"),
    formType: z.string(),
    // Convert to match the content field in database which expects Json
    content: z.string().optional().transform(val => val ? JSON.stringify({ text: val }) : JSON.stringify({})),
  });
  
  // Form setup
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      formType: "form",
      content: "",
    },
  });
  
  // Handle form submission
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createForm({
      userId: 1, // This should be the current user's ID
      title: values.title,
      type: values.formType, // Use formType value as the type field
      content: values.content as any, // Type will be correct after transform
      status: "draft",
    });
    setIsCreateFormOpen(false);
    form.reset();
  };
  
  // Get icon based on form type
  const getFormTypeIcon = (type: string) => {
    switch (type) {
      case 'invoice':
        return <FileSpreadsheet className="h-4 w-4" />;
      case 'template':
        return <Layout className="h-4 w-4" />;
      default:
        return <File className="h-4 w-4" />;
    }
  };
  
  const handleCreateTemplate = () => {
    setFormTemplateVisible(false);
    setFormBuilderVisible(true);
    setSelectedTemplate(null);
  };
  
  const handleUseTemplate = (template: Form) => {
    setFormTemplateVisible(false);
    setFormBuilderVisible(true);
    setSelectedTemplate(template);
  };
  
  const handleCreateNew = () => {
    if (activeType === "all") {
      // Go straight to form builder for new document
      setFormBuilderVisible(true);
    } else {
      // Use template gallery for other form types (not templates tab)
      setFormTemplateVisible(true); 
    }
  };
  
  const handleFormSave = (formData: any) => {
    setFormBuilderVisible(false);
    // Refresh form list would happen automatically via react-query
  };

  // Template gallery view
  if (formTemplateVisible) {
    return (
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white/60 hover:text-white/90 mr-2"
              onClick={() => setFormTemplateVisible(false)}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-lg font-light text-white/90">Choose Template</h2>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <TemplateGallery 
            forms={forms} 
            isLoading={isLoading} 
            onUseTemplate={handleUseTemplate} 
            onCreateTemplate={handleCreateTemplate}
          />
        </div>
      </div>
    );
  }

  // Default forms list view
  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-light text-white/90">Forms</h2>
          <div className="flex space-x-2">
            <button 
              className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 text-white/40 hover:text-white/70 transition-colors duration-200 rounded-md text-xs font-light"
            >
              <Filter className="h-3.5 w-3.5" />
              Filter
            </button>
            {activeType !== 'template' && (
              <button 
                className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 transition-colors duration-200 rounded-md text-white/40 hover:text-white/70 text-xs font-light"
                onClick={handleCreateNew}
              >
                <Plus className="h-3.5 w-3.5" />
                {activeType === 'all' ? 'Create New' : 'Create New'}
              </button>
            )}
          </div>
        </div>
        
        {/* Tabs */}
        <FormTabs activeTab={activeType} onTabChange={setActiveType} />
        
        {/* Form Builder or Document List */}
        <div className="flex-1 overflow-y-auto p-4">
          {formBuilderVisible ? (
            <FormBuilder 
              initialForm={selectedTemplate} 
              onSave={handleFormSave}
              onCancel={() => setFormBuilderVisible(false)}
            />
          ) : isLoading ? (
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
            <div className="space-y-3">
              {forms
                // No need to filter here as the API is now handling it
                // We're keeping this code for backwards compatibility with local filtering when needed
                .map(form => (
                  <div key={form.id} className="border border-white/5 rounded-lg bg-zinc-950/30 backdrop-blur-sm hover:bg-zinc-950/60 transition-all duration-200">
                    <FormCard 
                      form={form} 
                      onEdit={() => {
                        setSelectedTemplate(form);
                        setFormBuilderVisible(true);
                      }}
                    />
                  </div>
                ))
              }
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
                    : activeType === 'template'
                    ? 'No templates available. Templates will appear here when created.'
                    : `No ${activeType}s found. Create a new one or switch categories.`
                  }
                </p>
                {activeType !== 'template' && (
                  <button 
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-zinc-950 border border-white/5 hover:bg-zinc-900 transition-colors duration-200 rounded-md text-white/40 hover:text-white/70 text-xs font-light"
                    onClick={handleCreateNew}
                  >
                    <Plus className="h-3.5 w-3.5 mr-1" />
                    {activeType === 'all' ? 'Create Document' : 'Create New'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Legacy Create Form Dialog - kept for compatibility */}
      <Dialog open={isCreateFormOpen} onOpenChange={setIsCreateFormOpen}>
        <DialogContent className="bg-black border border-white/10 text-white max-w-md mx-auto">
          <DialogHeader>
            <DialogTitle className="text-white font-light text-xl">Create New Document</DialogTitle>
          </DialogHeader>
          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="space-y-4 py-2">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70">Title</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter document title" 
                          className="bg-zinc-900 border-white/5 text-white/80"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="formType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70">Document Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                          <SelectItem value="form">
                            <div className="flex items-center">
                              <File className="h-3.5 w-3.5 mr-2 text-white/60" />
                              <span>Form</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="invoice">
                            <div className="flex items-center">
                              <FileSpreadsheet className="h-3.5 w-3.5 mr-2 text-white/60" />
                              <span>Invoice</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="template">
                            <div className="flex items-center">
                              <Layout className="h-3.5 w-3.5 mr-2 text-white/60" />
                              <span>Template</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70">Content</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter form content or description" 
                          className="bg-zinc-900 border-white/5 text-white/80 min-h-[100px]"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
              </div>
              
              <DialogFooter className="mt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                  onClick={() => setIsCreateFormOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-white/10 hover:bg-white/20 text-white border-0" 
                >
                  Create
                </Button>
              </DialogFooter>
            </form>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
