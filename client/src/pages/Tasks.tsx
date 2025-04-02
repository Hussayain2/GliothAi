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
    <div className="p-4 h-full">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm h-full flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Tasks & Calendar</h2>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1.5"
            >
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button className="flex items-center gap-1.5">
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>
        
        {/* Calendar header */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200">
          <div className="flex items-center">
            <button 
              className="p-1 rounded-full hover:bg-gray-100 text-gray-600"
              onClick={navigatePrevious}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-medium text-gray-900 mx-4">{monthYearDisplay}</h3>
            <button 
              className="p-1 rounded-full hover:bg-gray-100 text-gray-600"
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
            <div className="border-r border-gray-300 mx-1"></div>
            <button 
              className={`px-3 py-1 text-sm rounded ${calendarView === 'day' ? 'bg-gray-100 text-gray-800' : 'text-gray-500 hover:bg-gray-100'}`}
              onClick={() => setCalendarView('day')}
            >
              Day
            </button>
            <button 
              className={`px-3 py-1 text-sm rounded ${calendarView === 'week' ? 'bg-gray-100 text-gray-800' : 'text-gray-500 hover:bg-gray-100'}`}
              onClick={() => setCalendarView('week')}
            >
              Week
            </button>
            <button 
              className={`px-3 py-1 text-sm rounded ${calendarView === 'month' ? 'bg-gray-100 text-gray-800' : 'text-gray-500 hover:bg-gray-100'}`}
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
        <div className="border-t border-gray-200 p-4">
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
