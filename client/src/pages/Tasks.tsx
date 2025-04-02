import { useTasks } from "@/hooks/useTasks";
import Calendar from "../components/tasks/Calendar";
import TaskList from "../components/tasks/TaskList";
import { 
  Filter, 
  Plus, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Tasks() {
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

  // Format month and year for display
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthYearDisplay = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;

  return (
    <div className="h-full flex flex-col">
      <div className="h-full flex flex-col bg-background text-foreground">
        <div className="p-4 border-b border-border/30 flex justify-between items-center">
          <h2 className="text-lg font-medium text-foreground">Tasks & Calendar</h2>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1.5"
            >
              <Filter className="h-4 w-4 opacity-70" />
              Filter
            </Button>
            <Button variant="secondary" className="flex items-center gap-1.5">
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>
        
        {/* Calendar header */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-border/30">
          <div className="flex items-center">
            <button 
              className="p-1 rounded-full hover:bg-muted/60 text-foreground/70 transition-colors"
              onClick={navigatePrevious}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-medium text-foreground mx-4">{monthYearDisplay}</h3>
            <button 
              className="p-1 rounded-full hover:bg-muted/60 text-foreground/70 transition-colors"
              onClick={navigateNext}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          
          <div className="flex space-x-2">
            <Button 
              variant={calendarView === "month" ? "secondary" : "ghost"} 
              size="sm"
              onClick={goToToday}
            >
              Today
            </Button>
            <div className="border-r border-border/30 mx-1"></div>
            <button 
              className={`px-3 py-1 text-sm rounded-md transition-colors ${calendarView === 'day' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted/60'}`}
              onClick={() => setCalendarView('day')}
            >
              Day
            </button>
            <button 
              className={`px-3 py-1 text-sm rounded-md transition-colors ${calendarView === 'week' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted/60'}`}
              onClick={() => setCalendarView('week')}
            >
              Week
            </button>
            <button 
              className={`px-3 py-1 text-sm rounded-md transition-colors ${calendarView === 'month' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted/60'}`}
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
        <div className="border-t border-border/30 p-4">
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
