import { useState, useEffect } from "react";
import { Task } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isToday } from "date-fns";

interface CalendarProps {
  currentDate: Date;
  view: "day" | "week" | "month";
  getTasksForDate: (date: Date) => Task[];
  isLoading: boolean;
}

export default function Calendar({ currentDate, view, getTasksForDate, isLoading }: CalendarProps) {
  const [calendarDays, setCalendarDays] = useState<Date[]>([]);
  
  // Generate calendar days based on the current view
  useEffect(() => {
    let days: Date[] = [];
    
    if (view === "day") {
      days = [currentDate];
    } else if (view === "week") {
      const weekStart = startOfWeek(currentDate);
      const weekEnd = endOfWeek(currentDate);
      days = eachDayOfInterval({ start: weekStart, end: weekEnd });
    } else {
      const monthStart = startOfMonth(currentDate);
      const monthEnd = endOfMonth(currentDate);
      const calendarStart = startOfWeek(monthStart);
      const calendarEnd = endOfWeek(monthEnd);
      days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
    }
    
    setCalendarDays(days);
  }, [currentDate, view]);
  
  // Format event time
  const formatEventTime = (dateStr: string | Date) => {
    const date = new Date(dateStr);
    return format(date, "h:mm a");
  };
  
  // Render a single calendar event
  const renderEvent = (task: Task, colorClass: string = "bg-primary-100 border-primary-400") => {
    return (
      <div key={task.id} className={`px-1 py-0.5 mb-1 text-xs rounded border-l-2 truncate ${colorClass}`}>
        {task.dueDate && (
          <span className="font-medium">{formatEventTime(task.dueDate)}</span>
        )} {task.title}
      </div>
    );
  };
  
  // Render days of the week header
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-full" />
        <div className="grid grid-cols-7 gap-4">
          {Array(35).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Days of week */}
      <div className="grid grid-cols-7 gap-px mb-1">
        {daysOfWeek.map(day => (
          <div key={day} className="text-xs font-medium text-gray-500 text-center">{day}</div>
        ))}
      </div>
      
      {/* Calendar days grid */}
      <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-gray-200">
        {calendarDays.map(day => {
          const dayTasks = getTasksForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isTodayDate = isToday(day);
          
          return (
            <div 
              key={day.toString()} 
              className={`h-24 border border-gray-200 p-1 overflow-hidden ${
                !isCurrentMonth ? 'bg-gray-50' : ''
              } ${isTodayDate ? 'bg-primary-50 border-primary-200' : ''}`}
            >
              {/* Day number */}
              <div className="text-right text-xs font-semibold text-gray-700 mb-1">
                {format(day, "d")}
              </div>
              
              {/* Events for this day */}
              {dayTasks.map(task => {
                // Determine color based on priority
                let colorClass = "bg-primary-100 border-primary-400";
                if (task.priority === "high") {
                  colorClass = "bg-yellow-100 border-yellow-400";
                } else if (task.priority === "low") {
                  colorClass = "bg-blue-100 border-blue-400";
                }
                
                return renderEvent(task, colorClass);
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
