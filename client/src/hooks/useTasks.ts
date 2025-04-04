import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Task, InsertTask } from "@shared/schema";

export function useTasks() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarView, setCalendarView] = useState<"day" | "week" | "month">("month");
  const queryClient = useQueryClient();
  
  // Fetch all tasks
  const { 
    data: tasks, 
    isLoading, 
    error 
  } = useQuery<Task[]>({
    queryKey: ['/api/tasks'],
  });
  
  // Fetch completed tasks
  const { data: completedTasks } = useQuery<Task[]>({
    queryKey: ['/api/tasks', { completed: true }],
  });
  
  // Fetch incomplete tasks (today's tasks)
  const { data: todaysTasks } = useQuery<Task[]>({
    queryKey: ['/api/tasks', { completed: false }],
  });
  
  // Mutation for creating a task
  const createTaskMutation = useMutation({
    mutationFn: async (task: InsertTask) => {
      const response = await apiRequest('POST', '/api/tasks', task);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
    }
  });
  
  // Mutation for updating a task
  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: number, updates: Partial<Task> }) => {
      const response = await apiRequest('PATCH', `/api/tasks/${id}`, updates);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
    }
  });
  
  // Toggle task completion
  const toggleTaskCompletion = (taskId: number, isCompleted: boolean) => {
    updateTaskMutation.mutate({ 
      id: taskId, 
      updates: { isCompleted: !isCompleted } 
    });
  };
  
  // Create a new task
  const createTask = (task: InsertTask) => {
    console.log("Creating task:", task);
    createTaskMutation.mutate(task);
    
    // Ensure views are synced by immediately invalidating the cache
    queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
  };
  
  // Get tasks for a specific date
  const getTasksForDate = (date: Date) => {
    if (!tasks) return [];
    
    const dateStr = date.toDateString();
    return tasks.filter(task => {
      // Check due date first
      if (task.dueDate && new Date(task.dueDate).toDateString() === dateStr) {
        return true;
      }
      
      // If no due date but has start time on this date
      if (task.startTime && new Date(task.startTime).toDateString() === dateStr) {
        return true;
      }
      
      return false;
    });
  };
  
  // Navigate to previous month/week/day
  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    if (calendarView === "day") {
      newDate.setDate(newDate.getDate() - 1);
    } else if (calendarView === "week") {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };
  
  // Navigate to next month/week/day
  const navigateNext = () => {
    const newDate = new Date(currentDate);
    if (calendarView === "day") {
      newDate.setDate(newDate.getDate() + 1);
    } else if (calendarView === "week") {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };
  
  // Navigate to today
  const goToToday = () => {
    setCurrentDate(new Date());
  };
  
  return {
    tasks,
    completedTasks,
    todaysTasks,
    currentDate,
    calendarView,
    isLoading,
    error,
    setCalendarView,
    createTask,
    toggleTaskCompletion,
    getTasksForDate,
    navigatePrevious,
    navigateNext,
    goToToday,
    isCreating: createTaskMutation.isPending,
    isUpdating: updateTaskMutation.isPending
  };
}
