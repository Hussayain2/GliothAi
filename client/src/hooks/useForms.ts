import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Form, InsertForm } from "@shared/schema";
import { FormBlockData } from "@/components/forms/FormBlock";

export type FormType = "all" | "invoice" | "form" | "template" | "contract" | "medical" | "consent";

export function useForms() {
  const [activeType, setActiveType] = useState<FormType>("all");
  const queryClient = useQueryClient();
  
  // Get the type param for API calls
  const getTypeParam = () => activeType === "all" ? undefined : activeType;
  
  // Fetch forms based on active type
  const { 
    data: forms, 
    isLoading, 
    error 
  } = useQuery<Form[]>({
    queryKey: ['/api/forms', { type: getTypeParam() }],
  });
  
  // Mutation for creating a form
  const createFormMutation = useMutation({
    mutationFn: async (form: InsertForm) => {
      // Handle blocks field
      if (form.blocks && typeof form.blocks !== 'string') {
        form.blocks = JSON.stringify(form.blocks);
      }
      
      const response = await apiRequest('POST', '/api/forms', form);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
    }
  });
  
  // Mutation for updating a form
  const updateFormMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: number, updates: Partial<Form> }) => {
      // Handle blocks field
      if (updates.blocks && typeof updates.blocks !== 'string') {
        updates.blocks = JSON.stringify(updates.blocks);
      }
      
      const response = await apiRequest('PATCH', `/api/forms/${id}`, updates);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
    }
  });
  
  // Mutation for creating form from template
  const createFromTemplateMutation = useMutation({
    mutationFn: async ({ templateId, customizations }: { templateId: number, customizations?: Record<string, any> }) => {
      const response = await apiRequest('POST', '/api/forms/create-from-template', {
        templateId,
        ...customizations
      });
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
    }
  });
  
  // Create a new form
  const createForm = (form: InsertForm) => {
    createFormMutation.mutate(form);
  };
  
  // Update an existing form
  const updateForm = (id: number, updates: Partial<Form>) => {
    updateFormMutation.mutate({ id, updates });
  };
  
  // Create form from template
  const createFromTemplate = (templateId: number, customizations?: Record<string, any>) => {
    createFromTemplateMutation.mutate({ templateId, customizations });
  };
  
  // Extract blocks from a form
  const getFormBlocks = (form?: Form): FormBlockData[] => {
    if (!form || !form.blocks) return [];
    
    try {
      // Handle both string and object formats
      const blocksStr = typeof form.blocks === 'string' ? form.blocks : JSON.stringify(form.blocks);
      return JSON.parse(blocksStr);
    } catch (error) {
      console.error("Error parsing form blocks:", error);
      return [];
    }
  };
  
  return {
    forms,
    activeType,
    setActiveType,
    isLoading,
    error,
    createForm,
    updateForm,
    createFromTemplate,
    getFormBlocks,
    isCreating: createFormMutation.isPending,
    isUpdating: updateFormMutation.isPending,
    isCreatingFromTemplate: createFromTemplateMutation.isPending
  };
}
