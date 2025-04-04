import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Form, InsertForm } from "@shared/schema";
import { FormBlockData } from "@/components/forms/FormBlock";

export type FormType = "all" | "template";

export function useForms() {
  const [activeType, setActiveType] = useState<FormType>("all");
  const queryClient = useQueryClient();
  
  // Get the query params for API calls
  const getQueryParams = () => {
    if (activeType === "all") return { isTemplate: 'false' };
    if (activeType === "template") return { isTemplate: 'true' };
    // Fallback case shouldn't be needed anymore
    return {};
  };
  
  // Helper to transform forms coming from the API to handle snake_case to camelCase conversion
  const transformForms = (forms: any[]): Form[] => {
    return forms.map(form => ({
      ...form,
      // Ensure isTemplate gets populated properly from is_template
      isTemplate: form.isTemplate || form.is_template || false
    }));
  };
  
  // Fetch forms based on active type
  const queryParams = getQueryParams();
  // Convert the query params to a proper Record<string, string> for URLSearchParams
  const searchParams: Record<string, string> = {};
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined) {
      searchParams[key] = String(value);
    }
  });
  const queryString = new URLSearchParams(searchParams).toString();
  const apiUrl = `/api/forms${queryString ? `?${queryString}` : ''}`;
  
  console.log(`Fetching forms with URL: ${apiUrl}`);
  
  const { 
    data: rawForms, 
    isLoading, 
    error 
  } = useQuery<any[]>({
    queryKey: [apiUrl],
  });
  
  // Apply transformation to handle snake_case to camelCase conversion
  const forms = rawForms ? transformForms(rawForms) : undefined;
  
  // Helper to invalidate all form queries
  const invalidateFormQueries = () => {
    queryClient.invalidateQueries({ 
      predicate: (query) => {
        const queryKey = query.queryKey[0];
        return typeof queryKey === 'string' && queryKey.startsWith('/api/forms');
      }
    });
  };
  
  // Mutation for creating a form
  const createFormMutation = useMutation({
    mutationFn: async (form: InsertForm) => {
      // Handle blocks field
      const formData = { ...form } as any; // Use type assertion to avoid TypeScript errors
      if (formData.blocks && typeof formData.blocks !== 'string') {
        formData.blocks = JSON.stringify(formData.blocks);
      }
      
      const response = await apiRequest('POST', '/api/forms', formData);
      return await response.json();
    },
    onSuccess: () => {
      invalidateFormQueries();
    }
  });
  
  // Mutation for updating a form
  const updateFormMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: number, updates: Partial<Form> }) => {
      // Handle blocks field
      const updatedData = { ...updates } as any; // Type assertion for updates
      if (updatedData.blocks && typeof updatedData.blocks !== 'string') {
        updatedData.blocks = JSON.stringify(updatedData.blocks);
      }
      
      const response = await apiRequest('PATCH', `/api/forms/${id}`, updatedData);
      return await response.json();
    },
    onSuccess: () => {
      invalidateFormQueries();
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
      invalidateFormQueries();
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
      const blocksStr = typeof form.blocks === 'string' ? form.blocks : JSON.stringify(form.blocks as any);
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
