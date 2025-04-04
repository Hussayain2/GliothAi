import React, { useState, ReactNode } from "react";
import { Form } from "@shared/schema";
import { 
  Layout, 
  Plus, 
  FileText, 
  Copy, 
  Info,
  Clipboard,
  FileSignature,
  Receipt,
  Stethoscope as StethoscopeIcon,
  ClipboardCheck,
  FileText as FileContract
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForms } from "@/hooks/useForms";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Define template interfaces to fix type errors
interface SystemTemplate {
  id: string;
  title: string;
  type: string;
  description: string;
  category: string;
  icon: ReactNode;
}

// Union type for all possible template types
type TemplateType = Form | SystemTemplate;

interface TemplateGalleryProps {
  forms: Form[] | undefined;
  isLoading: boolean;
  onUseTemplate: (template: any) => void;
  onCreateTemplate: () => void;
}

export default function TemplateGallery({ 
  forms, 
  isLoading, 
  onUseTemplate, 
  onCreateTemplate 
}: TemplateGalleryProps) {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const templatesFromLibrary = [
    {
      id: "tpl-invoice",
      title: "Basic Invoice",
      type: "invoice",
      description: "Standard invoice with client details, payment info, and itemized list",
      category: "business",
      icon: <Receipt className="h-6 w-6" />
    },
    {
      id: "tpl-consent",
      title: "Patient Consent Form",
      type: "consent",
      description: "Medical consent form with patient details, procedure info, and signature",
      category: "medical",
      icon: <ClipboardCheck className="h-6 w-6" />
    },
    {
      id: "tpl-medical",
      title: "Medical History Form",
      type: "medical",
      description: "Comprehensive patient history form with medications, allergies and conditions",
      category: "medical",
      icon: <StethoscopeIcon className="h-6 w-6" />
    },
    {
      id: "tpl-contract",
      title: "Service Agreement",
      type: "contract",
      description: "Legal contract template for service providers with terms and conditions",
      category: "business",
      icon: <FileContract className="h-6 w-6" />
    },
    {
      id: "tpl-signature",
      title: "Signature Request",
      type: "form",
      description: "Simple form for requesting electronic signatures on documents",
      category: "general",
      icon: <FileSignature className="h-6 w-6" />
    }
  ];
  
  const handleUseSystemTemplate = (template: any) => {
    // Here we would convert the system template to a form template
    // and then call onUseTemplate with it
    toast({
      title: "Using template",
      description: `Creating new form from template: ${template.title}`,
    });
    
    // Create a simplified Form object with default blocks for the system template
    const sampleBlocks = getDefaultBlocksForTemplate(template.type, template.id);
    
    const formTemplate: any = {
      id: template.id,
      title: template.title,
      type: template.type,
      blocks: sampleBlocks,
      isTemplate: true
    };
    
    onUseTemplate(formTemplate);
  };
  
  const getDefaultBlocksForTemplate = (type: string, id: string) => {
    // Return appropriate blocks for each template type
    switch (id) {
      case "tpl-invoice":
        return JSON.stringify([
          {
            id: "block-heading",
            type: "heading",
            title: "Invoice",
            expanded: true
          },
          {
            id: "block-client",
            type: "form",
            title: "Client Information",
            expanded: true,
            fields: [
              {
                id: "field-client-name",
                type: "text",
                label: "Client Name",
                required: true
              },
              {
                id: "field-client-email",
                type: "email",
                label: "Client Email",
                required: true
              },
              {
                id: "field-client-address",
                type: "textarea",
                label: "Billing Address",
                required: true
              }
            ]
          },
          {
            id: "block-items",
            type: "form",
            title: "Line Items",
            expanded: true,
            fields: [
              {
                id: "field-items",
                type: "textarea",
                label: "Services/Products",
                placeholder: "List items and prices...",
                required: true
              }
            ]
          },
          {
            id: "block-payment",
            type: "payment",
            title: "Payment Details",
            expanded: true,
            amount: "0.00",
            currency: "USD"
          }
        ]);
        
      case "tpl-consent":
        return JSON.stringify([
          {
            id: "block-heading",
            type: "heading",
            title: "Patient Consent Form",
            expanded: true
          },
          {
            id: "block-intro",
            type: "text",
            title: "Introduction",
            content: "This form documents your consent for the described medical procedure or treatment. Please read carefully and ask any questions before signing.",
            expanded: true
          },
          {
            id: "block-patient",
            type: "form",
            title: "Patient Information",
            expanded: true,
            fields: [
              {
                id: "field-patient-name",
                type: "text",
                label: "Patient Name",
                required: true
              },
              {
                id: "field-dob",
                type: "date",
                label: "Date of Birth",
                required: true
              },
              {
                id: "field-id",
                type: "text",
                label: "Patient ID",
                required: true
              }
            ]
          },
          {
            id: "block-procedure",
            type: "form",
            title: "Procedure Details",
            expanded: true,
            fields: [
              {
                id: "field-procedure",
                type: "text",
                label: "Procedure Name",
                required: true
              },
              {
                id: "field-provider",
                type: "text",
                label: "Healthcare Provider",
                required: true
              }
            ]
          },
          {
            id: "block-consent",
            type: "form",
            title: "Consent",
            expanded: true,
            fields: [
              {
                id: "field-consent",
                type: "checkbox",
                label: "I consent to the procedure described above",
                required: true
              },
              {
                id: "field-risks",
                type: "checkbox",
                label: "I understand the risks and benefits as explained to me",
                required: true
              }
            ]
          },
          {
            id: "block-signature",
            type: "signature",
            title: "Patient Signature",
            expanded: true
          }
        ]);
      
      case "tpl-medical":
        return JSON.stringify([
          {
            id: "block-heading",
            type: "heading",
            title: "Medical History Form",
            expanded: true
          },
          {
            id: "block-patient",
            type: "form",
            title: "Patient Information",
            expanded: true,
            fields: [
              {
                id: "field-name",
                type: "text",
                label: "Full Name",
                required: true
              },
              {
                id: "field-dob",
                type: "date",
                label: "Date of Birth",
                required: true
              },
              {
                id: "field-gender",
                type: "select",
                label: "Gender",
                options: ["Male", "Female", "Non-binary", "Prefer not to say"],
                required: true
              }
            ]
          },
          {
            id: "block-conditions",
            type: "form",
            title: "Medical Conditions",
            expanded: true,
            fields: [
              {
                id: "field-conditions",
                type: "textarea",
                label: "Current Medical Conditions",
                placeholder: "List any diagnosed conditions...",
                required: false
              },
              {
                id: "field-surgeries",
                type: "textarea",
                label: "Previous Surgeries",
                placeholder: "List surgeries with dates...",
                required: false
              }
            ]
          },
          {
            id: "block-medications",
            type: "form",
            title: "Current Medications",
            expanded: true,
            fields: [
              {
                id: "field-medications",
                type: "textarea",
                label: "Medications",
                placeholder: "List name, dosage, and frequency...",
                required: false
              },
              {
                id: "field-allergies",
                type: "textarea",
                label: "Allergies",
                placeholder: "List medications you are allergic to...",
                required: false
              }
            ]
          },
          {
            id: "block-signature",
            type: "signature",
            title: "Patient Signature",
            expanded: true
          }
        ]);
        
      case "tpl-contract":
        return JSON.stringify([
          {
            id: "block-heading",
            type: "heading",
            title: "Service Agreement",
            expanded: true
          },
          {
            id: "block-intro",
            type: "text",
            title: "Introduction",
            content: "This Service Agreement outlines the terms and conditions between the service provider and client. Please review carefully before signing.",
            expanded: true
          },
          {
            id: "block-parties",
            type: "form",
            title: "Parties",
            expanded: true,
            fields: [
              {
                id: "field-provider",
                type: "text",
                label: "Service Provider",
                required: true
              },
              {
                id: "field-client",
                type: "text",
                label: "Client",
                required: true
              }
            ]
          },
          {
            id: "block-services",
            type: "form",
            title: "Services",
            expanded: true,
            fields: [
              {
                id: "field-services",
                type: "textarea",
                label: "Description of Services",
                required: true
              },
              {
                id: "field-timeline",
                type: "textarea",
                label: "Timeline and Milestones",
                required: true
              }
            ]
          },
          {
            id: "block-compensation",
            type: "payment",
            title: "Compensation",
            expanded: true,
            amount: "0.00",
            currency: "USD"
          },
          {
            id: "block-terms",
            type: "text",
            title: "Terms and Conditions",
            content: "1. Payment: Payment will be made as specified in this agreement.\n2. Confidentiality: Both parties agree to maintain confidentiality.\n3. Termination: This agreement may be terminated with 30 days written notice.",
            expanded: true
          },
          {
            id: "block-signatures",
            type: "signature",
            title: "Signatures",
            expanded: true
          }
        ]);
        
      case "tpl-signature":
        return JSON.stringify([
          {
            id: "block-heading",
            type: "heading",
            title: "Signature Request",
            expanded: true
          },
          {
            id: "block-intro",
            type: "text",
            title: "Document Information",
            content: "Please review the attached document and provide your signature below to indicate your agreement.",
            expanded: true
          },
          {
            id: "block-signer",
            type: "form",
            title: "Signer Information",
            expanded: true,
            fields: [
              {
                id: "field-name",
                type: "text",
                label: "Full Name",
                required: true
              },
              {
                id: "field-title",
                type: "text",
                label: "Title/Position",
                required: false
              },
              {
                id: "field-email",
                type: "email",
                label: "Email Address",
                required: true
              }
            ]
          },
          {
            id: "block-confirmation",
            type: "form",
            title: "Confirmation",
            expanded: true,
            fields: [
              {
                id: "field-confirm",
                type: "checkbox",
                label: "I confirm that I have read and agree to the terms in the document",
                required: true
              }
            ]
          },
          {
            id: "block-signature",
            type: "signature",
            title: "Signature",
            expanded: true
          }
        ]);
        
      default:
        return "[]";
    }
  };
  
  const getTemplateIcon = (type: string) => {
    switch (type) {
      case "invoice":
        return <Receipt className="h-6 w-6" />;
      case "medical":
        return <StethoscopeIcon className="h-6 w-6" />;
      case "consent":
        return <ClipboardCheck className="h-6 w-6" />;
      case "contract":
        return <FileText className="h-6 w-6" />;
      case "template":
        return <Layout className="h-6 w-6" />;
      default:
        return <FileText className="h-6 w-6" />;
    }
  };
  
  return (
    <div>
      <Tabs defaultValue="my-templates" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-zinc-950">
          <TabsTrigger value="my-templates" className="data-[state=active]:bg-black data-[state=active]:text-white/90">
            My Templates
          </TabsTrigger>
          <TabsTrigger value="template-library" className="data-[state=active]:bg-black data-[state=active]:text-white/90">
            Template Library
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="my-templates" className="border-none p-0 mt-4">
          {forms && forms.filter(form => form.isTemplate).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {forms && forms
                .filter(form => form.isTemplate)
                .map((template) => (
                  <div 
                    key={template.id} 
                    className="border border-white/5 rounded-lg hover:border-white/10 transition-all duration-200 overflow-hidden bg-black cursor-pointer"
                    onClick={() => {
                      setSelectedTemplate(template);
                      setIsPreviewOpen(true);
                    }}
                  >
                    <div className="p-4">
                      <div className="flex items-center mb-3">
                        <div className="p-2 bg-zinc-950 rounded-md mr-3 text-white/60">
                          {getTemplateIcon(template.type)}
                        </div>
                        <div>
                          <h3 className="font-light text-white/90 text-lg">{template.title}</h3>
                          <p className="text-white/40 text-sm">
                            {template.type.charAt(0).toUpperCase() + template.type.slice(1)} Template
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-white/5 bg-zinc-950 px-4 py-3 flex justify-between items-center">
                      <span className="text-xs text-white/40">
                        Last edited {new Date(template.updatedAt).toLocaleDateString()}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white/40 hover:text-white/70 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUseTemplate(template);
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              }
              
              <div 
                className="border border-dashed border-white/10 rounded-lg hover:border-white/20 transition-all duration-200 overflow-hidden bg-zinc-950 cursor-pointer flex flex-col items-center justify-center p-6 h-[172px]"
                onClick={onCreateTemplate}
              >
                <div className="p-3 bg-black rounded-full mb-3 text-white/40">
                  <Plus className="h-6 w-6" />
                </div>
                <p className="text-white/60 text-center">Create New Template</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="bg-zinc-950 border border-white/5 p-4 rounded-full inline-flex items-center justify-center mb-4">
                <Layout className="h-6 w-6 text-white/30" />
              </div>
              <h3 className="text-lg font-light text-white/80 mb-1">No templates yet</h3>
              <p className="text-sm text-white/40 font-light mb-4">
                Create custom templates for frequently used forms
              </p>
              <Button 
                variant="outline" 
                className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                onClick={onCreateTemplate}
              >
                <Plus className="h-4 w-4 mr-1" />
                Create Template
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="template-library" className="border-none p-0 mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {templatesFromLibrary.map((template) => (
              <div 
                key={template.id} 
                className="border border-white/5 rounded-lg hover:border-white/10 transition-all duration-200 overflow-hidden bg-black cursor-pointer"
                onClick={() => {
                  setSelectedTemplate(template as any);
                  setIsPreviewOpen(true);
                }}
              >
                <div className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="p-2 bg-zinc-950 rounded-md mr-3 text-white/60">
                      {template.icon}
                    </div>
                    <div>
                      <h3 className="font-light text-white/90 text-lg">{template.title}</h3>
                      <p className="text-white/40 text-sm">
                        {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                      </p>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm">{template.description}</p>
                </div>
                <div className="border-t border-white/5 bg-zinc-950 px-4 py-3 flex justify-between items-center">
                  <span className="text-xs text-white/40 flex items-center">
                    <Info className="h-3.5 w-3.5 mr-1.5" />
                    System template
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white/40 hover:text-white/70 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUseSystemTemplate(template);
                    }}
                  >
                    <Clipboard className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Template Preview Dialog */}
      {selectedTemplate && (
        <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
          <DialogContent className="bg-black border border-white/10 text-white max-w-3xl mx-auto">
            <DialogHeader>
              <DialogTitle className="text-white font-light text-xl flex items-center">
                <div className="p-1.5 bg-zinc-950 rounded-md mr-2 text-white/60">
                  {('icon' in selectedTemplate) 
                    ? selectedTemplate.icon 
                    : getTemplateIcon(selectedTemplate.type)}
                </div>
                {selectedTemplate.title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="max-h-[60vh] overflow-y-auto py-4">
              <div className="space-y-4">
                {('description' in selectedTemplate) && (
                  <p className="text-white/70">{selectedTemplate.description}</p>
                )}
                
                <div className="border border-white/10 rounded-lg p-4 bg-zinc-950">
                  <h3 className="text-md font-medium text-white/80 mb-3">Template details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/40">Type:</span>
                      <span className="text-white/80">
                        {selectedTemplate.type.charAt(0).toUpperCase() + selectedTemplate.type.slice(1)}
                      </span>
                    </div>
                    
                    {('category' in selectedTemplate) && (
                      <div className="flex justify-between">
                        <span className="text-white/40">Category:</span>
                        <span className="text-white/80">
                          {selectedTemplate.category.charAt(0).toUpperCase() + selectedTemplate.category.slice(1)}
                        </span>
                      </div>
                    )}
                    
                    {('updatedAt' in selectedTemplate) && (
                      <div className="flex justify-between">
                        <span className="text-white/40">Last updated:</span>
                        <span className="text-white/80">
                          {new Date(selectedTemplate.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* We would display a preview of the form template here if available */}
                {/* This is a placeholder for the actual preview */}
                <div className="border border-white/5 rounded-lg p-4 bg-zinc-950/50">
                  <p className="text-white/40 text-sm text-center py-10">
                    Template preview would be displayed here
                  </p>
                </div>
              </div>
            </div>
            
            <DialogFooter className="mt-4">
              <Button 
                variant="outline" 
                className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                onClick={() => setIsPreviewOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                className="bg-white/10 hover:bg-white/20 text-white border-0" 
                onClick={() => {
                  setIsPreviewOpen(false);
                  if ('id' in selectedTemplate && typeof selectedTemplate.id === 'number') {
                    onUseTemplate(selectedTemplate as Form);
                  } else {
                    handleUseSystemTemplate(selectedTemplate);
                  }
                }}
              >
                <Copy className="h-4 w-4 mr-2" />
                Use Template
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}