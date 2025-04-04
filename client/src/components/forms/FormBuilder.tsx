import React, { useState, useEffect } from "react";
import { 
  Type,
  AlignLeft,
  Check,
  CreditCard,
  FileSignature,
  Minus,
  Plus,
  Save,
  Eye,
  EyeOff,
  ArrowLeft,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import FormBlock, { FormBlockData, BlockType } from "./FormBlock";
import { Form } from "@shared/schema";
import { useForms } from "@/hooks/useForms";
import { useToast } from "@/hooks/use-toast";

interface FormBuilderProps {
  initialForm?: Partial<Form> | null;
  onSave?: (form: any) => void;
  onCancel?: () => void;
}

export default function FormBuilder({ initialForm, onSave, onCancel }: FormBuilderProps) {
  const { toast } = useToast();
  const { updateForm, createForm } = useForms();
  const [title, setTitle] = useState(initialForm?.title || "");
  const [formType, setFormType] = useState(initialForm?.type || "form");
  const [blocks, setBlocks] = useState<FormBlockData[]>([]);
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Initialize blocks from existing form if available
  useEffect(() => {
    if (initialForm?.blocks) {
      try {
        // Parse blocks from JSON string if needed
        const parsedBlocks = typeof initialForm.blocks === 'string' 
          ? JSON.parse(initialForm.blocks) 
          : initialForm.blocks;
          
        if (Array.isArray(parsedBlocks)) {
          setBlocks(parsedBlocks);
        }
      } catch (error) {
        console.error("Error parsing form blocks:", error);
        setBlocks([]);
      }
    } else {
      // Add one heading block by default for new forms
      setBlocks([
        {
          id: `block-${Date.now()}`,
          type: "heading",
          title: "Untitled Form",
          expanded: true
        }
      ]);
    }
  }, [initialForm]);
  
  const addBlock = (type: BlockType) => {
    const newBlock: FormBlockData = {
      id: `block-${Date.now()}`,
      type,
      expanded: true
    };
    
    switch (type) {
      case "heading":
        newBlock.title = "Section Heading";
        break;
      case "text":
        newBlock.title = "Section Title";
        newBlock.content = "Enter your content here...";
        break;
      case "form":
        newBlock.title = "Form Section";
        newBlock.fields = [];
        break;
      case "payment":
        newBlock.title = "Payment Information";
        newBlock.amount = "0.00";
        newBlock.currency = "USD";
        break;
      case "signature":
        newBlock.title = "Signature";
        break;
    }
    
    setBlocks([...blocks, newBlock]);
  };
  
  const updateBlock = (index: number, updatedBlock: FormBlockData) => {
    const newBlocks = [...blocks];
    newBlocks[index] = updatedBlock;
    setBlocks(newBlocks);
  };
  
  const deleteBlock = (index: number) => {
    const newBlocks = [...blocks];
    newBlocks.splice(index, 1);
    setBlocks(newBlocks);
  };
  
  const moveBlockUp = (index: number) => {
    if (index === 0) return;
    const newBlocks = [...blocks];
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[index - 1];
    newBlocks[index - 1] = temp;
    setBlocks(newBlocks);
  };
  
  const moveBlockDown = (index: number) => {
    if (index === blocks.length - 1) return;
    const newBlocks = [...blocks];
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[index + 1];
    newBlocks[index + 1] = temp;
    setBlocks(newBlocks);
  };
  
  const handleSave = async () => {
    if (!title.trim()) {
      toast({
        title: "Error",
        description: "Form title is required",
        variant: "destructive",
      });
      return;
    }
    
    try {
      setSaving(true);
      
      const formData = {
        userId: 1, // Replace with the current user's ID
        title,
        type: formType,
        content: JSON.stringify({}),
        blocks: JSON.stringify(blocks),
        status: "draft",
        isTemplate: formType === "template",
        createdBy: "user"
      };
      
      if (initialForm?.id) {
        // Update existing form
        await updateForm(initialForm.id, formData);
        toast({
          title: "Success",
          description: "Form updated successfully",
        });
      } else {
        // Create new form
        await createForm(formData);
        toast({
          title: "Success",
          description: "Form created successfully",
        });
      }
      
      if (onSave) {
        onSave(formData);
      }
    } catch (error) {
      console.error("Error saving form:", error);
      toast({
        title: "Error",
        description: "Failed to save form",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };
  
  return (
    <div className="h-full flex flex-col bg-black text-white">
      <div className="border-b border-white/5 p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {onCancel && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white/60 hover:text-white/90"
              onClick={onCancel}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <div>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter form title"
              className="bg-transparent border-0 px-0 text-lg text-white/90 focus-visible:ring-0 h-auto py-0"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={formType} onValueChange={setFormType}>
            <SelectTrigger className="w-32 bg-zinc-950 border-white/5 text-white/80">
              <SelectValue placeholder="Form type" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
              <SelectItem value="form">Form</SelectItem>
              <SelectItem value="invoice">Invoice</SelectItem>
              <SelectItem value="template">Template</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="medical">Medical</SelectItem>
              <SelectItem value="consent">Consent</SelectItem>
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? (
              <>
                <EyeOff className="h-4 w-4 mr-2" />
                Edit
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </>
            )}
          </Button>
          
          <Button
            onClick={handleSave}
            className="bg-white/10 hover:bg-white/20 text-white border-0"
            disabled={saving}
          >
            {saving ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save {initialForm?.id ? "Changes" : "Form"}
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-4">
          {previewMode ? (
            <div className="py-4">
              <h1 className="text-2xl font-light text-white/90 mb-6">{title || "Untitled Form"}</h1>
              
              {blocks.map((block, index) => (
                <FormBlock
                  key={block.id}
                  block={block}
                  index={index}
                  onChange={updateBlock}
                  onDelete={deleteBlock}
                  onMoveUp={moveBlockUp}
                  onMoveDown={moveBlockDown}
                  editable={false}
                  preview={true}
                />
              ))}
            </div>
          ) : (
            <>
              {blocks.map((block, index) => (
                <FormBlock
                  key={block.id}
                  block={block}
                  index={index}
                  onChange={updateBlock}
                  onDelete={deleteBlock}
                  onMoveUp={moveBlockUp}
                  onMoveDown={moveBlockDown}
                />
              ))}
              
              <div className="my-4">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                    onClick={() => addBlock("heading")}
                  >
                    <Type className="h-4 w-4 mr-1" />
                    Heading
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                    onClick={() => addBlock("text")}
                  >
                    <AlignLeft className="h-4 w-4 mr-1" />
                    Text
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                    onClick={() => addBlock("form")}
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Form Fields
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                    onClick={() => addBlock("payment")}
                  >
                    <CreditCard className="h-4 w-4 mr-1" />
                    Payment
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                    onClick={() => addBlock("signature")}
                  >
                    <FileSignature className="h-4 w-4 mr-1" />
                    Signature
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                    onClick={() => addBlock("divider")}
                  >
                    <Minus className="h-4 w-4 mr-1" />
                    Divider
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}