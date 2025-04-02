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
  const renderEvent = (task: Task, colorClass: string = "bg-zinc-900 border-white/10") => {
    let timeDisplay = "";
    
    if (task.startTime && task.endTime) {
      // Display start-end time range
      timeDisplay = `${formatEventTime(task.startTime)}-${formatEventTime(task.endTime)}`;
    } else if (task.startTime) {
      // Display just start time
      timeDisplay = formatEventTime(task.startTime);
    }
    
    return (
      <div key={task.id} className={`px-1.5 py-0.5 mb-1 text-xs rounded border-l-2 truncate ${colorClass}`}>
        {timeDisplay && (
          <span className="font-light text-white/80">{timeDisplay} </span>
        )}
        <span className="text-white/90">{task.title}</span>
      </div>
    );
  };
  
  // Render days of the week header
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-full bg-white/5" />
        <div className="grid grid-cols-7 gap-px">
          {Array(35).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Days of week */}
      <div className="grid grid-cols-7 gap-px mb-2">
        {daysOfWeek.map(day => (
          <div key={day} className="text-xs font-light text-white/50 text-center">{day}</div>
        ))}
      </div>
      
      {/* Calendar days grid */}
      <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black">
        {calendarDays.map(day => {
          const dayTasks = getTasksForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isTodayDate = isToday(day);
          
          return (
            <div 
              key={day.toString()} 
              className={`h-24 border border-white/5 p-1.5 overflow-hidden ${
                !isCurrentMonth ? 'bg-black' : 'bg-zinc-950'
              } ${isTodayDate ? 'bg-zinc-900 border-white/10' : ''}`}
            >
              {/* Day number */}
              <div className={`text-right text-xs mb-1.5 ${
                isCurrentMonth 
                  ? isTodayDate 
                    ? 'font-medium text-white' 
                    : 'font-light text-white/70' 
                  : 'font-light text-white/30'
              }`}>
                {format(day, "d")}
              </div>
              
              {/* Events for this day */}
              {dayTasks.map(task => {
                // Determine color based on priority
                let colorClass = "bg-zinc-900 border-white/10 text-white/80";
                if (task.priority === "high") {
                  colorClass = "bg-zinc-900 border-yellow-500/30 text-white/90";
                } else if (task.priority === "low") {
                  colorClass = "bg-zinc-900 border-blue-500/20 text-white/70";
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
