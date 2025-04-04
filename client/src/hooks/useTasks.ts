import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Task, InsertTask } from "@shared/schema";

export function useTasks() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarView, setCalendarView] = useState<"month">("month");
  const [zoomedDay, setZoomedDay] = useState<Date | null>(null);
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
  
  // Navigate to previous month or day when zoomed
  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    if (zoomedDay) {
      // If zoomed into a day, navigate to previous day
      const prevDay = new Date(zoomedDay);
      prevDay.setDate(prevDay.getDate() - 1);
      setZoomedDay(prevDay);
    } else {
      // Otherwise navigate to previous month
      newDate.setMonth(newDate.getMonth() - 1);
      setCurrentDate(newDate);
    }
  };
  
  // Navigate to next month or day when zoomed
  const navigateNext = () => {
    const newDate = new Date(currentDate);
    if (zoomedDay) {
      // If zoomed into a day, navigate to next day
      const nextDay = new Date(zoomedDay);
      nextDay.setDate(nextDay.getDate() + 1);
      setZoomedDay(nextDay);
    } else {
      // Otherwise navigate to next month
      newDate.setMonth(newDate.getMonth() + 1);
      setCurrentDate(newDate);
    }
  };
  
  // Navigate to today
  const goToToday = () => {
    setCurrentDate(new Date());
  };
  
  // Handle zooming into a specific day
  const zoomIntoDay = (date: Date) => {
    setZoomedDay(date);
  };
  
  // Handle zooming out to month view
  const zoomOut = () => {
    setZoomedDay(null);
  };
  
  return {
    tasks,
    completedTasks,
    todaysTasks,
    currentDate,
    calendarView,
    zoomedDay,
    isLoading,
    error,
    setCalendarView,
    createTask,
    toggleTaskCompletion,
    getTasksForDate,
    navigatePrevious,
    navigateNext,
    goToToday,
    zoomIntoDay,
    zoomOut,
    isCreating: createTaskMutation.isPending,
    isUpdating: updateTaskMutation.isPending
  };
}
