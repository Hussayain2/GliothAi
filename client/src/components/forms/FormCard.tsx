import { Form } from "@shared/schema";
import React, { useState } from "react";
import { 
  FileText, 
  FileEdit, 
  Download, 
  ExternalLink, 
  Copy,
  X,
  Check
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form as FormProvider, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { insertFormSchema } from "@shared/schema";
import { z } from "zod";
import { useForms } from "@/hooks/useForms";

interface FormCardProps {
  form: Form;
}

export default function FormCard({ form }: FormCardProps) {
  const [isEditFormOpen, setIsEditFormOpen] = useState(false);
  const { updateForm } = useForms();
  
  // Form validation schema with additional validation
  const formSchema = insertFormSchema.extend({
    title: z.string().min(1, "Title is required"),
    formType: z.string(),
    // Convert to match the content field in database which expects Json
    content: z.string().optional().transform(val => val ? JSON.stringify({ text: val }) : JSON.stringify({})),
  });
  
  // Extract content as string from JSON if possible
  const getContentString = (): string => {
    try {
      const content = form.content as any;
      if (typeof content === 'string') {
        const parsedContent = JSON.parse(content);
        return parsedContent.text || '';
      }
      return content?.text || '';
    } catch (e) {
      return '';
    }
  };
  
  // Form setup
  const editForm = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: form.title,
      formType: form.type,
      content: getContentString(),
    },
  });
  
  // Handle form submission
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    updateForm(form.id, {
      title: values.title,
      type: values.formType, // Use formType value as the type field
      content: values.content as any, // Type will be correct after transform
      status: form.status || "draft",
    });
    setIsEditFormOpen(false);
    editForm.reset({
      title: values.title,
      formType: values.formType,
      content: getContentString(),
    });
  };
  const getStatusBadge = () => {
    switch (form.status) {
      case "paid":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-900 text-white/70 border border-white/5">Paid</span>;
      case "draft":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-950 text-white/50 border border-white/5">Draft</span>;
      case "sent":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-900 text-white/70 border border-white/5">Sent</span>;
      case "template":
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-light bg-zinc-900 text-white/70 border border-white/5">Template</span>;
      default:
        return null;
    }
  };
  
  const getFormIcon = () => {
    if (form.type === "invoice") {
      return <FileText className="h-5 w-5 text-white/50 mr-1.5" />;
    } else {
      return <FileText className="h-5 w-5 text-white/50 mr-1.5" />;
    }
  };
  
  const getTimeAgo = () => {
    try {
      return formatDistanceToNow(new Date(form.updatedAt), { addSuffix: true });
    } catch (e) {
      return "recently";
    }
  };

  return (
    <div className="border border-white/5 rounded-lg hover:border-white/10 transition-all duration-200 overflow-hidden bg-black">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            {getFormIcon()}
            <span className="font-light text-white/90">{form.title}</span>
          </div>
          {getStatusBadge()}
        </div>
        <div className="space-y-1 text-sm">
          {form.recipient && (
            <div className="flex justify-between">
              <span className="text-white/40">Client:</span>
              <span className="text-white/80 font-light">{form.recipient}</span>
            </div>
          )}
          
          {form.amount && (
            <div className="flex justify-between">
              <span className="text-white/40">Amount:</span>
              <span className="text-white/80 font-light">{form.amount}</span>
            </div>
          )}
          
          {form.isTemplate && (
            <div className="flex justify-between">
              <span className="text-white/40">Fields:</span>
              <span className="text-white/80">5</span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span className="text-white/40">
              {form.isTemplate ? "Last edited:" : "Date:"}
            </span>
            <span className="text-white/80">
              {format(new Date(form.updatedAt), "MMM d, yyyy")}
            </span>
          </div>
          
          {form.isTemplate && (
            <div className="flex justify-between">
              <span className="text-white/40">Uses:</span>
              <span className="text-white/80">12 times</span>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-white/5 bg-zinc-950 px-4 py-3 flex justify-between items-center">
        <span className="text-xs text-white/40">
          {form.createdBy === "ai" ? "Created by Glioth AI" : `Updated ${getTimeAgo()}`}
        </span>
        <div className="flex space-x-2">
          <button 
            className="p-1 text-white/40 hover:text-white/70 transition-colors"
            onClick={() => setIsEditFormOpen(true)}
          >
            <FileEdit className="h-4 w-4" />
          </button>
          {form.type === "invoice" ? (
            <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
              <Download className="h-4 w-4" />
            </button>
          ) : form.isTemplate ? (
            <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
              <Copy className="h-4 w-4" />
            </button>
          ) : (
            <button className="p-1 text-white/40 hover:text-white/70 transition-colors">
              <ExternalLink className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      
      {/* Edit Form Dialog */}
      <Dialog open={isEditFormOpen} onOpenChange={setIsEditFormOpen}>
        <DialogContent className="bg-black border border-white/10 text-white max-w-md mx-auto">
          <DialogHeader>
            <DialogTitle className="text-white font-light text-xl">Edit Document</DialogTitle>
          </DialogHeader>
          <FormProvider {...editForm}>
            <form onSubmit={editForm.handleSubmit(onSubmit)}>
              <div className="space-y-4 py-2">
                <FormField
                  control={editForm.control}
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
                  control={editForm.control}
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
                              <FileText className="h-3.5 w-3.5 mr-2 text-white/60" />
                              <span>Form</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="invoice">
                            <div className="flex items-center">
                              <FileText className="h-3.5 w-3.5 mr-2 text-white/60" />
                              <span>Invoice</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="template">
                            <div className="flex items-center">
                              <FileText className="h-3.5 w-3.5 mr-2 text-white/60" />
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
                  control={editForm.control}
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
                  onClick={() => setIsEditFormOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-white/10 hover:bg-white/20 text-white border-0" 
                >
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
