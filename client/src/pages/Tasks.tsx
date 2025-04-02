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
            <button className="flex items-center gap-1.5 py-1.5 px-3 bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors duration-200 rounded-md text-white/60 hover:text-white/80 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add Task
            </button>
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
