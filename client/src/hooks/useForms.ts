import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Form, InsertForm } from "@shared/schema";

export type FormType = "all" | "invoice" | "form" | "template";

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
      const response = await apiRequest('PATCH', `/api/forms/${id}`, updates);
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
  
  return {
    forms,
    activeType,
    setActiveType,
    isLoading,
    error,
    createForm,
    updateForm,
    isCreating: createFormMutation.isPending,
    isUpdating: updateFormMutation.isPending
  };
}
