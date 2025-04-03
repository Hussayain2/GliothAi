import React, { useState } from "react";
import { 
  GripVertical, 
  Plus, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Type,
  AlignLeft,
  Check,
  CreditCard,
  Info,
  FileSignature,
  CalendarDays
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

// Block types
export type FieldType = 
  | "text" 
  | "textarea" 
  | "number" 
  | "date" 
  | "email" 
  | "phone" 
  | "checkbox" 
  | "select" 
  | "signature"
  | "payment";

export type BlockType =
  | "heading"
  | "text"
  | "form"
  | "payment"
  | "signature"
  | "divider";

export interface FormFieldConfig {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[]; // For select fields
  defaultValue?: string | boolean | number;
  validation?: {
    pattern?: string;
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
  };
}

export interface FormBlockData {
  id: string;
  type: BlockType;
  title?: string;
  description?: string;
  fields?: FormFieldConfig[];
  content?: string;
  expanded?: boolean;
  amount?: string;
  currency?: string;
}

interface FormBlockProps {
  block: FormBlockData;
  index: number;
  onChange: (index: number, updatedBlock: FormBlockData) => void;
  onDelete: (index: number) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  editable?: boolean;
  preview?: boolean;
}

export default function FormBlock({ 
  block, 
  index, 
  onChange, 
  onDelete, 
  onMoveUp, 
  onMoveDown,
  editable = true,
  preview = false
}: FormBlockProps) {
  const [expanded, setExpanded] = useState(block.expanded !== false);
  
  const handleToggleExpand = () => {
    if (!editable) return;
    setExpanded(!expanded);
    onChange(index, { ...block, expanded: !expanded });
  };
  
  const updateBlock = (updates: Partial<FormBlockData>) => {
    onChange(index, { ...block, ...updates });
  };
  
  const addField = () => {
    const newField: FormFieldConfig = {
      id: `field-${Date.now()}`,
      type: "text",
      label: "New Field",
      placeholder: "Enter value",
      required: false
    };
    
    updateBlock({ 
      fields: [...(block.fields || []), newField] 
    });
  };
  
  const updateField = (fieldIndex: number, updates: Partial<FormFieldConfig>) => {
    const updatedFields = [...(block.fields || [])];
    updatedFields[fieldIndex] = { ...updatedFields[fieldIndex], ...updates };
    updateBlock({ fields: updatedFields });
  };
  
  const removeField = (fieldIndex: number) => {
    const updatedFields = [...(block.fields || [])];
    updatedFields.splice(fieldIndex, 1);
    updateBlock({ fields: updatedFields });
  };
  
  const renderBlockIcon = () => {
    switch (block.type) {
      case "heading":
        return <Type className="h-4 w-4" />;
      case "text":
        return <AlignLeft className="h-4 w-4" />;
      case "form":
        return <Check className="h-4 w-4" />;
      case "payment":
        return <CreditCard className="h-4 w-4" />;
      case "signature":
        return <FileSignature className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };
  
  // Render different content based on block type
  const renderBlockContent = () => {
    if (!expanded && !preview) return null;
    
    switch (block.type) {
      case "heading":
        return (
          <div className="space-y-4">
            {!preview && (
              <Input
                value={block.title || ""}
                onChange={(e) => updateBlock({ title: e.target.value })}
                placeholder="Enter heading"
                className="bg-zinc-900 border-white/5 text-white/80 font-medium text-lg"
                disabled={!editable}
              />
            )}
            {preview && (
              <h2 className="text-xl font-medium text-white/90 py-1">{block.title}</h2>
            )}
          </div>
        );
        
      case "text":
        return (
          <div className="space-y-4">
            {!preview && (
              <>
                <Input
                  value={block.title || ""}
                  onChange={(e) => updateBlock({ title: e.target.value })}
                  placeholder="Enter title (optional)"
                  className="bg-zinc-900 border-white/5 text-white/80"
                  disabled={!editable}
                />
                <Textarea
                  value={block.content || ""}
                  onChange={(e) => updateBlock({ content: e.target.value })}
                  placeholder="Enter content"
                  className="bg-zinc-900 border-white/5 text-white/80 min-h-[100px]"
                  disabled={!editable}
                />
              </>
            )}
            {preview && (
              <>
                {block.title && <h3 className="text-md font-medium text-white/80">{block.title}</h3>}
                <p className="text-white/70 whitespace-pre-wrap">{block.content}</p>
              </>
            )}
          </div>
        );
        
      case "form":
        return (
          <div className="space-y-4">
            {!preview && (
              <Input
                value={block.title || ""}
                onChange={(e) => updateBlock({ title: e.target.value })}
                placeholder="Enter section title"
                className="bg-zinc-900 border-white/5 text-white/80"
                disabled={!editable}
              />
            )}
            
            {preview && block.title && (
              <h3 className="text-md font-medium text-white/80">{block.title}</h3>
            )}
            
            <div className="space-y-4">
              {(block.fields || []).map((field, fieldIndex) => (
                <div key={field.id} className={`${!preview ? 'border border-white/5 rounded-md p-3 bg-black' : ''}`}>
                  {!preview ? (
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value={field.id} className="border-white/5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <GripVertical className="h-4 w-4 text-white/40" />
                            <AccordionTrigger className="py-2 text-sm hover:no-underline">
                              <span className="text-white/70">{field.label || "Unnamed Field"}</span>
                              <span className="ml-2 text-white/40 text-xs">({field.type})</span>
                            </AccordionTrigger>
                          </div>
                          <button 
                            onClick={() => removeField(fieldIndex)}
                            className="text-white/40 hover:text-white/70 p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <AccordionContent className="pt-2">
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <Label className="text-white/60 mb-1.5 block text-xs">Field Type</Label>
                                <Select 
                                  value={field.type} 
                                  onValueChange={(value) => updateField(fieldIndex, { type: value as FieldType })}
                                >
                                  <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                                    <SelectValue placeholder="Field type" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                                    <SelectItem value="text">Text</SelectItem>
                                    <SelectItem value="textarea">Text Area</SelectItem>
                                    <SelectItem value="number">Number</SelectItem>
                                    <SelectItem value="date">Date</SelectItem>
                                    <SelectItem value="email">Email</SelectItem>
                                    <SelectItem value="phone">Phone</SelectItem>
                                    <SelectItem value="checkbox">Checkbox</SelectItem>
                                    <SelectItem value="select">Select</SelectItem>
                                    <SelectItem value="signature">Signature</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-white/60 mb-1.5 block text-xs">Field Label</Label>
                                <Input
                                  value={field.label}
                                  onChange={(e) => updateField(fieldIndex, { label: e.target.value })}
                                  placeholder="Field label"
                                  className="bg-zinc-900 border-white/5 text-white/80"
                                />
                              </div>
                            </div>
                            
                            <div>
                              <Label className="text-white/60 mb-1.5 block text-xs">Placeholder</Label>
                              <Input
                                value={field.placeholder || ""}
                                onChange={(e) => updateField(fieldIndex, { placeholder: e.target.value })}
                                placeholder="Field placeholder"
                                className="bg-zinc-900 border-white/5 text-white/80"
                              />
                            </div>
                            
                            {field.type === "select" && (
                              <div>
                                <Label className="text-white/60 mb-1.5 block text-xs">Options (one per line)</Label>
                                <Textarea
                                  value={(field.options || []).join('\n')}
                                  onChange={(e) => updateField(fieldIndex, { 
                                    options: e.target.value.split('\n').filter(opt => opt.trim() !== '') 
                                  })}
                                  placeholder="Enter options, one per line"
                                  className="bg-zinc-900 border-white/5 text-white/80 min-h-[80px]"
                                />
                              </div>
                            )}
                            
                            <div className="flex items-center space-x-2">
                              <Switch
                                id={`required-${field.id}`}
                                checked={field.required || false}
                                onCheckedChange={(checked) => updateField(fieldIndex, { required: checked })}
                              />
                              <Label htmlFor={`required-${field.id}`} className="text-white/60 text-xs">
                                Required field
                              </Label>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ) : (
                    <div className="mb-3">
                      <Label className="mb-1 block text-sm text-white/70">{field.label} {field.required && <span className="text-red-400">*</span>}</Label>
                      {field.type === "text" && (
                        <Input
                          placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                          className="bg-zinc-900 border-white/5 text-white/80"
                          disabled={!editable}
                        />
                      )}
                      {field.type === "textarea" && (
                        <Textarea
                          placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                          className="bg-zinc-900 border-white/5 text-white/80 min-h-[80px]"
                          disabled={!editable}
                        />
                      )}
                      {field.type === "number" && (
                        <Input
                          type="number"
                          placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                          className="bg-zinc-900 border-white/5 text-white/80"
                          disabled={!editable}
                        />
                      )}
                      {field.type === "date" && (
                        <div className="flex items-center relative">
                          <Input
                            type="date"
                            placeholder={field.placeholder || "Select date"}
                            className="bg-zinc-900 border-white/5 text-white/80"
                            disabled={!editable}
                          />
                          <CalendarDays className="absolute right-3 h-4 w-4 text-white/40 pointer-events-none" />
                        </div>
                      )}
                      {field.type === "email" && (
                        <Input
                          type="email"
                          placeholder={field.placeholder || "Enter email address"}
                          className="bg-zinc-900 border-white/5 text-white/80"
                          disabled={!editable}
                        />
                      )}
                      {field.type === "phone" && (
                        <Input
                          type="tel"
                          placeholder={field.placeholder || "Enter phone number"}
                          className="bg-zinc-900 border-white/5 text-white/80"
                          disabled={!editable}
                        />
                      )}
                      {field.type === "checkbox" && (
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={`checkbox-${field.id}`}
                            className="rounded bg-zinc-900 border-white/20 text-white"
                            disabled={!editable}
                          />
                          <label 
                            htmlFor={`checkbox-${field.id}`}
                            className="text-sm text-white/70"
                          >
                            {field.placeholder || field.label}
                          </label>
                        </div>
                      )}
                      {field.type === "select" && (
                        <Select disabled={!editable}>
                          <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                            <SelectValue placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`} />
                          </SelectTrigger>
                          <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                            {(field.options || []).map((option, i) => (
                              <SelectItem key={i} value={option}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      {field.type === "signature" && (
                        <div className="h-24 border border-dashed border-white/20 rounded-md flex items-center justify-center">
                          <span className="text-white/40 text-sm">Signature field</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              {!preview && editable && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2 bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white w-full"
                  onClick={addField}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Field
                </Button>
              )}
            </div>
          </div>
        );
        
      case "payment":
        return (
          <div className="space-y-4">
            {!preview && (
              <>
                <Input
                  value={block.title || ""}
                  onChange={(e) => updateBlock({ title: e.target.value })}
                  placeholder="Payment section title"
                  className="bg-zinc-900 border-white/5 text-white/80"
                  disabled={!editable}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white/60 mb-1.5 block text-xs">Amount</Label>
                    <Input
                      value={block.amount || ""}
                      onChange={(e) => updateBlock({ amount: e.target.value })}
                      placeholder="0.00"
                      className="bg-zinc-900 border-white/5 text-white/80"
                      disabled={!editable}
                    />
                  </div>
                  <div>
                    <Label className="text-white/60 mb-1.5 block text-xs">Currency</Label>
                    <Select 
                      value={block.currency || "USD"} 
                      onValueChange={(value) => updateBlock({ currency: value })}
                      disabled={!editable}
                    >
                      <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                        <SelectValue placeholder="Currency" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="CAD">CAD</SelectItem>
                        <SelectItem value="AUD">AUD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            )}
            
            {preview && (
              <div className="border border-white/10 rounded-lg p-4 bg-zinc-950">
                <h3 className="text-md font-medium text-white/80 mb-2">{block.title || "Payment"}</h3>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white/60">Amount:</span>
                  <span className="text-white/90 font-medium text-lg">
                    {block.currency || "USD"} {block.amount || "0.00"}
                  </span>
                </div>
                <Button 
                  className="w-full bg-white/10 hover:bg-white/20 text-white border-0"
                  disabled={!editable}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Make Payment
                </Button>
              </div>
            )}
          </div>
        );
        
      case "signature":
        return (
          <div className="space-y-4">
            {!preview && (
              <Input
                value={block.title || ""}
                onChange={(e) => updateBlock({ title: e.target.value })}
                placeholder="Signature section title"
                className="bg-zinc-900 border-white/5 text-white/80"
                disabled={!editable}
              />
            )}
            
            {preview && block.title && (
              <h3 className="text-md font-medium text-white/80 mb-2">{block.title}</h3>
            )}
            
            <div className={`${preview ? 'border border-white/10' : 'border border-dashed border-white/20'} rounded-lg p-4 bg-zinc-950 text-center`}>
              <div className="h-32 flex items-center justify-center">
                <span className="text-white/40">
                  {preview ? "Sign here" : "Signature area preview"}
                </span>
              </div>
              {preview && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2 bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                  disabled={!editable}
                >
                  <FileSignature className="h-4 w-4 mr-1" />
                  Sign Here
                </Button>
              )}
            </div>
          </div>
        );
        
      case "divider":
        return (
          <div className="py-2">
            <div className="border-t border-white/10 my-2"></div>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className={`${!preview ? 'border border-white/5 rounded-lg mb-4 bg-zinc-950' : 'mb-6'}`}>
      {!preview && (
        <div className="flex items-center justify-between p-3 border-b border-white/5">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-black rounded text-white/60">
              {renderBlockIcon()}
            </div>
            <span className="text-white/70 text-sm font-light">
              {block.type.charAt(0).toUpperCase() + block.type.slice(1)}
            </span>
          </div>
          
          <div className="flex items-center space-x-1">
            {editable && (
              <>
                <button
                  onClick={() => onMoveUp(index)}
                  className="p-1 text-white/40 hover:text-white/70 transition-colors"
                  title="Move up"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onMoveDown(index)}
                  className="p-1 text-white/40 hover:text-white/70 transition-colors"
                  title="Move down"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(index)}
                  className="p-1 text-white/40 hover:text-white/70 transition-colors"
                  title="Delete block"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={handleToggleExpand}
                  className="p-1 text-white/40 hover:text-white/70 transition-colors"
                  title={expanded ? "Collapse" : "Expand"}
                >
                  {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </>
            )}
          </div>
        </div>
      )}
      
      <div className={`${!preview && 'p-3'}`}>
        {renderBlockContent()}
      </div>
    </div>
  );
}