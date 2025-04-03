import { useTasks } from "@/hooks/useTasks";
import Calendar from "../components/tasks/Calendar";
import TaskList from "../components/tasks/TaskList";
import { 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Calendar as CalendarIcon,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format, addHours, parse } from "date-fns";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { useState, useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { User } from "@shared/schema";
import * as chrono from 'chrono-node';

// Parse natural language date/time strings like "12mar 2-4pm" or "tomorrow 9am"
function parseDateTimeString(input: string): { dueDate?: Date, startTime?: Date, endTime?: Date } | null {
  try {
    // Use chrono to parse the natural language date/time
    const results = chrono.parse(input);
    
    if (!results || results.length === 0) {
      return null;
    }
    
    let dueDate: Date | undefined = undefined;
    let startTime: Date | undefined = undefined;
    let endTime: Date | undefined = undefined;
    
    // Get the date from the first result
    if (results[0].start) {
      startTime = results[0].start.date();
      dueDate = new Date(startTime);
    }
    
    // If there's an end date/time (like in a range "2-4pm")
    if (results[0].end) {
      endTime = results[0].end.date();
    }
    
    return { dueDate, startTime, endTime };
  } catch (error) {
    console.error("Error parsing date string:", error);
    return null;
  }
}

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
    dateTimeString: z.string().optional(),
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
    if (!currentUser || !currentUser.id) {
      console.error("User not authenticated");
      // Wait for user data to be available
      const checkUser = setInterval(() => {
        if (currentUser && currentUser.id) {
          clearInterval(checkUser);
          submitTaskWithUser(data, currentUser);
        }
      }, 300);
      // Set a timeout to prevent infinite checking
      setTimeout(() => clearInterval(checkUser), 5000);
      return;
    }
    
    submitTaskWithUser(data, currentUser);
  };
  
  // Helper function to submit task with a valid user
  const submitTaskWithUser = (data: z.infer<typeof taskFormSchema>, user: User) => {
    // Prepare task data
    let dueDate: Date | undefined = undefined;
    let startTime: Date | undefined = undefined;
    let endTime: Date | undefined = undefined;
    
    // Parse natural language date/time string if provided
    if (data.dateTimeString) {
      const parsedDates = parseDateTimeString(data.dateTimeString);
      if (parsedDates) {
        dueDate = parsedDates.dueDate;
        startTime = parsedDates.startTime;
        endTime = parsedDates.endTime;
      }
    }
    
    const taskData = {
      title: data.title,
      description: data.description,
      taskType: data.taskType,
      priority: data.priority,
      dueDate: dueDate,
      meetingPlatform: data.meetingPlatform,
      meetingLink: data.meetingLink,
      userId: user.id,
      startTime,
      endTime,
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
                            <FormControl>
                              <div className="flex space-x-1 bg-zinc-950 p-0.5 rounded-md border border-white/5">
                                <button
                                  type="button"
                                  onClick={() => field.onChange("todo")}
                                  className={`flex-1 px-3 py-1.5 text-xs rounded-sm transition-colors ${
                                    field.value === "todo" 
                                      ? "bg-zinc-900 text-white/80" 
                                      : "bg-transparent text-white/40 hover:text-white/60"
                                  }`}
                                >
                                  To-Do Task
                                </button>
                                <button
                                  type="button"
                                  onClick={() => field.onChange("event")}
                                  className={`flex-1 px-3 py-1.5 text-xs rounded-sm transition-colors ${
                                    field.value === "event" 
                                      ? "bg-zinc-900 text-white/80" 
                                      : "bg-transparent text-white/40 hover:text-white/60"
                                  }`}
                                >
                                  Calendar Event
                                </button>
                              </div>
                            </FormControl>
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
                            <FormControl>
                              <div className="flex space-x-1 bg-zinc-950 p-0.5 rounded-md border border-white/5">
                                <button
                                  type="button"
                                  onClick={() => field.onChange("low")}
                                  className={`flex-1 px-3 py-1.5 text-xs rounded-sm transition-colors ${
                                    field.value === "low" 
                                      ? "bg-zinc-900 text-white/80" 
                                      : "bg-transparent text-white/40 hover:text-white/60"
                                  }`}
                                >
                                  Low
                                </button>
                                <button
                                  type="button"
                                  onClick={() => field.onChange("normal")}
                                  className={`flex-1 px-3 py-1.5 text-xs rounded-sm transition-colors ${
                                    field.value === "normal" 
                                      ? "bg-zinc-900 text-white/80" 
                                      : "bg-transparent text-white/40 hover:text-white/60"
                                  }`}
                                >
                                  Normal
                                </button>
                                <button
                                  type="button"
                                  onClick={() => field.onChange("high")}
                                  className={`flex-1 px-3 py-1.5 text-xs rounded-sm transition-colors ${
                                    field.value === "high" 
                                      ? "bg-zinc-900 text-white/80" 
                                      : "bg-transparent text-white/40 hover:text-white/60"
                                  }`}
                                >
                                  High
                                </button>
                              </div>
                            </FormControl>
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
                      name="dateTimeString"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70">Date & Time</FormLabel>
                          <div className="flex items-center">
                            <FormControl>
                              <Input 
                                placeholder="e.g., 'tomorrow 2-4pm' or '12mar 9am'" 
                                className="bg-zinc-900 border-white/5 text-white/80"
                                {...field}
                              />
                            </FormControl>
                            <Clock className="ml-2 h-4 w-4 text-white/40" />
                          </div>
                          <div className="text-xs text-white/40 mt-1">
                            Enter date and time using natural language. Examples: 'tomorrow 3pm', '12mar 2-4pm', 'next monday 9am'
                          </div>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    
                    {taskType === "event" && (
                      <>
                        <div className="space-y-1 mb-4">
                          <FormLabel className="text-white/70">Meeting Details</FormLabel>
                          <div className="flex gap-3 items-start">
                            <FormField
                              control={form.control}
                              name="meetingPlatform"
                              render={({ field }) => (
                                <FormItem className="flex-1">
                                  <Select 
                                    onValueChange={(value) => {
                                      field.onChange(value);
                                      
                                      // Auto-generate meeting links based on platform
                                      if (value === "zoom") {
                                        const meetingId = Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');
                                        form.setValue("meetingLink", `https://zoom.us/j/${meetingId}`);
                                      } else if (value === "google_meet") {
                                        const meetCode = Array.from({length: 3}, () => 
                                          String.fromCharCode(97 + Math.floor(Math.random() * 26))).join('') + 
                                          '-' + Array.from({length: 4}, () => 
                                          String.fromCharCode(97 + Math.floor(Math.random() * 26))).join('');
                                        form.setValue("meetingLink", `https://meet.google.com/${meetCode}`);
                                      } else if (value === "teams") {
                                        const meetingId = Math.random().toString(36).substring(2, 10);
                                        form.setValue("meetingLink", `https://teams.microsoft.com/l/meetup-join/${meetingId}`);
                                      } else {
                                        // For "other", don't auto-generate
                                        form.setValue("meetingLink", "");
                                      }
                                    }} 
                                    defaultValue={field.value}
                                  >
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
                            
                            {/* Meeting Status Badge */}
                            {form.watch("meetingPlatform") && (
                              <div className="flex items-center h-10 px-3 bg-zinc-900 rounded-md border border-white/5">
                                <div className="flex items-center">
                                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2"></div>
                                  <span className="text-xs text-white/70">Ready</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <FormField
                          control={form.control}
                          name="meetingLink"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/70">Meeting Link</FormLabel>
                              <div className="flex items-center gap-2">
                                <FormControl className="flex-1">
                                  <Input 
                                    placeholder={form.watch("meetingPlatform") === "other" ? 
                                      "Enter custom meeting URL" : "Auto-generated link (can be edited)"}
                                    className="bg-zinc-900 border-white/5 text-white/80"
                                    {...field}
                                    value={field.value || ""}
                                  />
                                </FormControl>
                                {field.value && (
                                  <Button
                                    type="button"
                                    variant="outline"
                                    className="h-10 px-3 bg-zinc-900 border-white/5 text-white/70 hover:bg-zinc-800 hover:text-white transition-colors"
                                    onClick={() => {
                                      // Copy to clipboard
                                      navigator.clipboard.writeText(field.value || "");
                                    }}
                                  >
                                    Copy
                                  </Button>
                                )}
                              </div>
                              <div className="text-xs text-white/40 mt-1">
                                {form.watch("meetingPlatform") === "other" ? 
                                  "Enter your custom meeting URL" : 
                                  "A link has been auto-generated. You can edit it if needed."}
                              </div>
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
