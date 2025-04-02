import { useTasks } from "@/hooks/useTasks";
import Calendar from "../components/tasks/Calendar";
import TaskList from "../components/tasks/TaskList";
import { 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Calendar as CalendarIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { useState, useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Tasks() {
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const { currentUser } = useContext(AppContext);
  
  const {
    currentDate,
    calendarView,
    todaysTasks,
    isLoading,
    error,
    setCalendarView,
    createTask,
    toggleTaskCompletion,
    getTasksForDate,
    navigatePrevious,
    navigateNext,
    goToToday
  } = useTasks();
  
  // Define form validation schema
  const taskFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    taskType: z.enum(["todo", "event"]),
    priority: z.enum(["low", "normal", "high"]).default("normal"),
    dueDate: z.date().optional(),
    startTime: z.date().optional(),
    endTime: z.date().optional(),
    location: z.string().optional(),
    meetingPlatform: z.enum(["zoom", "google_meet", "teams", "other"]).optional(),
    meetingLink: z.string().url().optional().or(z.literal("")),
  });
  
  // Task form
  const form = useForm<z.infer<typeof taskFormSchema>>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: "",
      description: "",
      taskType: "todo",
      priority: "normal",
    }
  });
  
  // Handle form submission
  const onSubmit = (data: z.infer<typeof taskFormSchema>) => {
    if (!currentUser) {
      console.error("User not authenticated");
      return;
    }
    
    // Prepare task data
    const taskData = {
      ...data,
      userId: currentUser.id,
      // Convert startTime and endTime to include the date from dueDate
      startTime: data.startTime && data.dueDate ? 
        new Date(
          data.dueDate.getFullYear(),
          data.dueDate.getMonth(),
          data.dueDate.getDate(),
          data.startTime.getHours(),
          data.startTime.getMinutes()
        ) : undefined,
      endTime: data.endTime && data.dueDate ? 
        new Date(
          data.dueDate.getFullYear(),
          data.dueDate.getMonth(),
          data.dueDate.getDate(),
          data.endTime.getHours(),
          data.endTime.getMinutes()
        ) : undefined,
    };
    
    createTask(taskData);
    setIsAddTaskOpen(false);
    form.reset();
  };
  
  // Watch taskType to show/hide relevant fields
  const taskType = form.watch("taskType");

  // Format month and year for display
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthYearDisplay = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;

  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-lg font-light text-white">Tasks & Calendar</h2>
          <div className="flex space-x-2">
            <button 
              className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-white/60 hover:text-white/80 transition-colors duration-200 rounded-md text-xs"
            >
              <Filter className="h-3.5 w-3.5" />
              Filter
            </button>
            <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
              <DialogTrigger asChild>
                <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
                  <Plus className="h-3.5 w-3.5" />
                  Add Task
                </button>
              </DialogTrigger>
              <DialogContent className="bg-zinc-950 border-white/10 text-white">
                <DialogHeader>
                  <DialogTitle className="font-light text-white/90">Create New Task</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="flex gap-4 mb-4">
                      <FormField
                        control={form.control}
                        name="taskType"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel className="text-white/70">Task Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                                <SelectItem value="todo">To-Do Task</SelectItem>
                                <SelectItem value="event">Calendar Event</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-red-400" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="priority"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel className="text-white/70">Priority</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                                  <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="normal">Normal</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-red-400" />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70">Title</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Task title" 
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
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70">Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Enter task details" 
                              className="bg-zinc-900 border-white/5 text-white/80 min-h-[80px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="dueDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-white/70">Due Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "bg-zinc-900 border-white/5 text-white/80 hover:bg-zinc-900 hover:text-white pl-3 text-left font-normal",
                                    !field.value && "text-white/50"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-zinc-900 border-white/5" align="start">
                              <CalendarComponent
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    
                    {taskType === "event" && (
                      <>
                        <div className="flex gap-4">
                          <FormField
                            control={form.control}
                            name="startTime"
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormLabel className="text-white/70">Start Time</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="time" 
                                    className="bg-zinc-900 border-white/5 text-white/80"
                                    {...field} 
                                    value={field.value ? format(field.value, "HH:mm") : ""}
                                    onChange={(e) => {
                                      const [hours, minutes] = e.target.value.split(":");
                                      const date = new Date();
                                      date.setHours(parseInt(hours));
                                      date.setMinutes(parseInt(minutes));
                                      field.onChange(date);
                                    }}
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400" />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="endTime"
                            render={({ field }) => (
                              <FormItem className="flex-1">
                                <FormLabel className="text-white/70">End Time</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="time" 
                                    className="bg-zinc-900 border-white/5 text-white/80"
                                    {...field} 
                                    value={field.value ? format(field.value, "HH:mm") : ""}
                                    onChange={(e) => {
                                      const [hours, minutes] = e.target.value.split(":");
                                      const date = new Date();
                                      date.setHours(parseInt(hours));
                                      date.setMinutes(parseInt(minutes));
                                      field.onChange(date);
                                    }}
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400" />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <FormField
                          control={form.control}
                          name="location"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70">Location</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Physical location or 'Remote'" 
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
                          name="meetingPlatform"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70">Meeting Platform</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-zinc-900 border-white/5 text-white/80">
                                    <SelectValue placeholder="Select platform" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-zinc-900 border-white/5 text-white/80">
                                  <SelectItem value="zoom">Zoom</SelectItem>
                                  <SelectItem value="google_meet">Google Meet</SelectItem>
                                  <SelectItem value="teams">Microsoft Teams</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage className="text-red-400" />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="meetingLink"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70">Meeting Link</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="https://zoom.us/j/123456789" 
                                  className="bg-zinc-900 border-white/5 text-white/80"
                                  {...field}
                                  value={field.value || ""}
                                />
                              </FormControl>
                              <FormMessage className="text-red-400" />
                            </FormItem>
                          )}
                        />
                      </>
                    )}
                    
                    <DialogFooter>
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="bg-transparent border-white/10 text-white/70 hover:bg-zinc-900 hover:text-white"
                        onClick={() => setIsAddTaskOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-white/10 hover:bg-white/20 text-white border-0" 
                      >
                        Create Task
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        
        {/* Calendar header */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center">
            <button 
              className="p-1.5 rounded-md hover:bg-zinc-900 text-white/60 hover:text-white/80 transition-colors"
              onClick={navigatePrevious}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="text-base font-light text-white mx-4">{monthYearDisplay}</h3>
            <button 
              className="p-1.5 rounded-md hover:bg-zinc-900 text-white/60 hover:text-white/80 transition-colors"
              onClick={navigateNext}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          
          <div className="flex space-x-2">
            <button 
              className="px-3 py-1.5 text-xs rounded-md bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 text-white/60 hover:text-white/80"
              onClick={goToToday}
            >
              Today
            </button>
            <div className="border-r border-white/5 mx-1"></div>
            <button 
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${calendarView === 'day' ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-zinc-900 hover:text-white/80'}`}
              onClick={() => setCalendarView('day')}
            >
              Day
            </button>
            <button 
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${calendarView === 'week' ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-zinc-900 hover:text-white/80'}`}
              onClick={() => setCalendarView('week')}
            >
              Week
            </button>
            <button 
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${calendarView === 'month' ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-zinc-900 hover:text-white/80'}`}
              onClick={() => setCalendarView('month')}
            >
              Month
            </button>
          </div>
        </div>
        
        {/* Calendar grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <Calendar 
            currentDate={currentDate}
            view={calendarView}
            getTasksForDate={getTasksForDate}
            isLoading={isLoading}
          />
        </div>
        
        {/* Task list */}
        <div className="border-t border-white/5 p-4">
          <h3 className="text-sm font-light text-white/80 mb-3">Today's Tasks</h3>
          <TaskList
            tasks={todaysTasks || []}
            isLoading={isLoading}
            onToggleTask={toggleTaskCompletion}
          />
        </div>
      </div>
    </div>
  );
}
