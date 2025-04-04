import { useState, useEffect } from "react";
import { Task } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, 
  format, isSameMonth, isToday, isPast, isFuture, 
  addHours, startOfDay, endOfDay, isSameDay, 
  differenceInMinutes, getHours, getMinutes, setHours, setMinutes,
  getDay
} from "date-fns";
import { Video, Link, Calendar as CalendarIcon, Clock } from "lucide-react";

interface CalendarProps {
  currentDate: Date;
  view: "day" | "week" | "month";
  getTasksForDate: (date: Date) => Task[];
  isLoading: boolean;
  onTimeBlockClick?: (date: Date, hour?: number) => void;
}

export default function Calendar({ currentDate, view, getTasksForDate, isLoading, onTimeBlockClick }: CalendarProps) {
  const [calendarDays, setCalendarDays] = useState<Date[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartHour, setDragStartHour] = useState<number | null>(null);
  const [dragEndHour, setDragEndHour] = useState<number | null>(null);
  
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
  
  // Add global mouse up handler to end dragging
  useEffect(() => {
    // Handler for mouse up anywhere in the document
    const handleGlobalMouseUp = () => {
      if (isDragging && dragStartHour !== null && dragEndHour !== null) {
        const startHour = Math.min(dragStartHour, dragEndHour);
        const endHour = Math.max(dragStartHour, dragEndHour);
        
        // Create a date at the start hour
        if (onTimeBlockClick) {
          const date = new Date(currentDate);
          date.setHours(startHour);
          date.setMinutes(0);
          
          // Open task dialog with the time range
          onTimeBlockClick(date, startHour);
        }
        
        // Reset drag state
        setIsDragging(false);
        setDragStartHour(null);
        setDragEndHour(null);
      } else if (isDragging) {
        // Just reset the drag state if we didn't have both start and end
        setIsDragging(false);
        setDragStartHour(null);
        setDragEndHour(null);
      }
    };
    
    // Add the event listener
    document.addEventListener('mouseup', handleGlobalMouseUp);
    
    // Clean up
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, dragStartHour, dragEndHour, currentDate, onTimeBlockClick]);
  
  // Format event time
  const formatEventTime = (dateStr: string | Date) => {
    const date = new Date(dateStr);
    return format(date, "h:mm a");
  };
  
  // Get meeting status indicator (now only returns the status but doesn't render UI)
  const getMeetingStatus = (task: Task): { isLive: boolean; color: string } => {
    if (task.taskType !== 'event' || !task.startTime) {
      return { isLive: false, color: 'bg-gray-500' };
    }
    
    const startTime = new Date(task.startTime);
    const endTime = task.endTime ? new Date(task.endTime) : null;
    
    // If the meeting is happening now (started but not ended)
    if (isPast(startTime) && (!endTime || isFuture(endTime))) {
      return { isLive: true, color: 'bg-green-500' };
    }
    
    return { isLive: false, color: 'bg-red-500' };
  };
  
  // Render a single calendar event
  const renderEvent = (task: Task, colorClass: string = "bg-zinc-900 border-white/10", compact: boolean = false) => {
    let timeDisplay = "";
    
    if (task.startTime && task.endTime) {
      // Display start-end time range
      timeDisplay = `${formatEventTime(task.startTime)}-${formatEventTime(task.endTime)}`;
    } else if (task.startTime) {
      // Display just start time
      timeDisplay = formatEventTime(task.startTime);
    }
    
    // Get meeting status if applicable
    const meetingStatus = task.taskType === 'event' ? getMeetingStatus(task) : null;
    
    // Platform labels for meetings
    const platformLabels: Record<string, string> = {
      'zoom': 'Zoom',
      'google_meet': 'Meet',
      'teams': 'Teams',
      'other': 'Meeting'
    };
    
    if (compact) {
      // Compact version for daily/weekly view
      return (
        <div key={task.id} className={`px-1.5 py-0.5 mb-1 text-xs rounded border-l-2 ${colorClass}`}>
          <div className="flex items-center justify-between truncate">
            <div className="truncate">
              <span className="text-white/90">{task.title}</span>
            </div>
            
            {task.taskType === 'event' && task.meetingPlatform && task.meetingLink && (
              <a 
                href={task.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 flex-shrink-0 flex items-center gap-1 text-white/50 hover:text-white/90 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                {meetingStatus && (
                  <div className={`w-1.5 h-1.5 rounded-full ${meetingStatus.color} ${meetingStatus.isLive ? 'animate-pulse' : ''}`}></div>
                )}
                <Video className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      );
    }
    
    return (
      <div key={task.id} className={`px-1.5 py-0.5 mb-1 text-xs rounded border-l-2 ${colorClass}`}>
        <div className="flex items-center justify-between truncate">
          <div className="truncate">
            {timeDisplay && (
              <span className="font-light text-white/80">{timeDisplay} </span>
            )}
            <span className="text-white/90">{task.title}</span>
          </div>
          
          {task.taskType === 'event' && task.meetingPlatform && task.meetingLink && (
            <a 
              href={task.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 flex-shrink-0 flex items-center gap-1 text-white/50 hover:text-white/90 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              {meetingStatus && (
                <div className={`w-1.5 h-1.5 rounded-full ${meetingStatus.color} ${meetingStatus.isLive ? 'animate-pulse' : ''}`}></div>
              )}
              <Video className="h-3 w-3" />
              <span className="text-xs">{platformLabels[task.meetingPlatform as keyof typeof platformLabels] || 'Join'}</span>
            </a>
          )}
        </div>
      </div>
    );
  };
  
  // Generate time slots for day view
  const generateTimeSlots = () => {
    const slots = [];
    const dayStart = setHours(setMinutes(new Date(currentDate), 0), 7); // Start at 7 AM
    
    for (let i = 0; i < 14; i++) { // Show 14 hours (7 AM to 9 PM)
      slots.push(addHours(dayStart, i));
    }
    
    return slots;
  };
  
  // Position an event in the day timeline
  const getEventPosition = (task: Task, startHour: number = 7): { top: number, height: number } => {
    if (!task.startTime) {
      return { top: 0, height: 30 };
    }
    
    const startTime = new Date(task.startTime);
    const endTime = task.endTime ? new Date(task.endTime) : addHours(startTime, 1);
    
    // Calculate position relative to day start (7 AM)
    const dayStart = setHours(setMinutes(new Date(currentDate), 0), startHour);
    const startMinutes = differenceInMinutes(startTime, dayStart);
    const durationMinutes = differenceInMinutes(endTime, startTime);
    
    // Convert to percentage for positioning (1 minute = 1px in a 60px hour)
    const top = Math.max(0, startMinutes);
    const height = Math.max(30, durationMinutes); // Minimum height of 30px
    
    return { top, height };
  };
  
  // Generate tasks grouped by time slots (for day view)
  const getTasksByHour = (date: Date) => {
    const dayTasks = getTasksForDate(date);
    
    // Sort tasks by start time
    return dayTasks.sort((a, b) => {
      if (!a.startTime && !b.startTime) return 0;
      if (!a.startTime) return 1;
      if (!b.startTime) return -1;
      
      return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
    });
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

  // Render day view (EXACTLY like month view but with hours)
  if (view === "day") {
    const dayTasks = getTasksByHour(currentDate);
    
    // Create an array of 24 hours (0-23) to display in a grid
    // We'll arrange them exactly like days in the month view
    const hoursList = Array.from({ length: 24 }).map((_, i) => i);
    
    // Hour labels (24-hour format for display)
    const hourLabels = ["12 AM", "1 AM", "2 AM", "3 AM", "4 AM", "5 AM", "6 AM"];
    
    return (
      <div>
        <div className="text-center mb-3 font-light text-white/80">
          {format(currentDate, "EEEE, MMMM d, yyyy")}
        </div>
        
        {/* Hours header - exactly like days of week in month view */}
        <div className="grid grid-cols-7 gap-px mb-2">
          {hourLabels.map((hourLabel, index) => (
            <div key={index} className="text-xs font-light text-white/50 text-center">{hourLabel}</div>
          ))}
        </div>
        
        {/* Hours grid - exactly like days grid in month view */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black">
          {hoursList.map(hour => {
            // Create a time object for this hour on the current date
            const time = new Date(currentDate);
            time.setHours(hour, 0, 0, 0);
            
            // Find tasks for this hour
            const tasksInHour = dayTasks.filter(task => {
              if (!task.startTime) return false;
              const taskHour = getHours(new Date(task.startTime));
              return taskHour === hour;
            });
            
            const isCurrentHour = isSameDay(currentDate, new Date()) && getHours(new Date()) === hour;
            const isWorkingHour = hour >= 7 && hour <= 21; // Consider 7am-9pm as "working hours"
            const isDraggedOver = isDragging && 
              dragStartHour !== null && 
              hour >= Math.min(dragStartHour, dragEndHour || dragStartHour) && 
              hour <= Math.max(dragStartHour, dragEndHour || dragStartHour);
            
            return (
              <div 
                key={hour} 
                className={`h-24 border border-white/5 p-1.5 overflow-hidden ${
                  !isWorkingHour ? 'bg-black' : 'bg-zinc-950'
                } ${isCurrentHour ? 'bg-zinc-900 border-white/10' : ''} 
                ${isDraggedOver ? 'bg-white/10' : ''}
                cursor-pointer hover:bg-zinc-900 transition-colors`}
                onClick={() => isWorkingHour && onTimeBlockClick && onTimeBlockClick(currentDate, hour)}
                onMouseDown={() => {
                  if (isWorkingHour) {
                    setIsDragging(true);
                    setDragStartHour(hour);
                    setDragEndHour(hour);
                  }
                }}
                onMouseOver={() => {
                  if (isDragging && isWorkingHour) {
                    setDragEndHour(hour);
                  }
                }}
                onMouseUp={() => {
                  if (isDragging && dragStartHour !== null && dragEndHour !== null && isWorkingHour) {
                    const startHour = Math.min(dragStartHour, dragEndHour);
                    if (onTimeBlockClick) {
                      const date = new Date(currentDate);
                      date.setHours(startHour);
                      date.setMinutes(0);
                      onTimeBlockClick(date, startHour);
                      setIsDragging(false);
                      setDragStartHour(null);
                      setDragEndHour(null);
                    }
                  }
                }}
              >
                {/* Hour number (like day number in month view) */}
                <div className={`text-right text-xs mb-1.5 ${
                  isWorkingHour 
                    ? isCurrentHour 
                      ? 'font-medium text-white' 
                      : 'font-light text-white/70' 
                    : 'font-light text-white/30'
                }`}>
                  {format(time, "h a")}
                </div>
                
                {/* Tasks for this hour */}
                {tasksInHour.map(task => {
                  // Determine color based on priority
                  let colorClass = "bg-zinc-900 border-white/10 text-white/80";
                  if (task.priority === "high") {
                    colorClass = "bg-zinc-900 border-yellow-500/30 text-white/90";
                  } else if (task.priority === "low") {
                    colorClass = "bg-zinc-900 border-blue-500/20 text-white/70";
                  }
                  
                  return renderEvent(task, colorClass, true);
                })}
                
                {/* Current time indicator */}
                {isCurrentHour && (
                  <div className="absolute left-0 right-0 border-t border-red-500 z-10 px-1" 
                    style={{ 
                      top: `${Math.min(24 + getMinutes(new Date()) * (72/60), 96)}px` 
                    }}>
                    <div className="absolute -top-1.5 left-1 w-2 h-2 rounded-full bg-red-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  
  // Render week view with morning and evening blocks for each day
  if (view === "week") {
    const weekDays = calendarDays;

    return (
      <div>
        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-px mb-2">
          {daysOfWeek.map(day => (
            <div key={day} className="text-xs font-light text-white/50 text-center">{day}</div>
          ))}
        </div>
        
        {/* Morning blocks - first row */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black mb-4">
          {weekDays.map(day => {
            // Get tasks for this day and filter for morning tasks (before noon)
            const dayTasks = getTasksForDate(day);
            const morningTasks = dayTasks.filter(task => {
              if (!task.startTime) return false;
              const taskHour = getHours(new Date(task.startTime));
              return taskHour < 12;
            });
            
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDate = isToday(day);
            const isMorningNow = isTodayDate && getHours(new Date()) < 12;
            
            return (
              <div 
                key={`${day.toString()}-morning`} 
                className={`h-24 border border-white/5 p-1.5 overflow-hidden ${
                  !isCurrentMonth ? 'bg-black' : 'bg-zinc-950'
                } ${isTodayDate ? 'bg-zinc-900 border-white/10' : ''} 
                ${isMorningNow ? 'bg-zinc-800' : ''}
                cursor-pointer hover:bg-zinc-900 transition-colors`}
                onClick={() => onTimeBlockClick && onTimeBlockClick(day, 9)}
              >
                {/* Day/Period indicator */}
                <div className={`text-right text-xs mb-1.5 ${
                  isCurrentMonth 
                    ? isTodayDate 
                      ? 'font-medium text-white' 
                      : 'font-light text-white/70' 
                    : 'font-light text-white/30'
                }`}>
                  <div>{format(day, "EEE d")}</div>
                  <div className="text-white/50">Morning</div>
                </div>
                
                {/* Events for this morning */}
                {morningTasks.map(task => {
                  // Determine color based on priority
                  let colorClass = "bg-zinc-900 border-white/10 text-white/80";
                  if (task.priority === "high") {
                    colorClass = "bg-zinc-900 border-yellow-500/30 text-white/90";
                  } else if (task.priority === "low") {
                    colorClass = "bg-zinc-900 border-blue-500/20 text-white/70";
                  }
                  
                  return renderEvent(task, colorClass, true);
                })}
              </div>
            );
          })}
        </div>
        
        {/* Evening blocks - second row */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black">
          {weekDays.map(day => {
            // Get tasks for this day and filter for afternoon/evening tasks (noon or later)
            const dayTasks = getTasksForDate(day);
            const eveningTasks = dayTasks.filter(task => {
              if (!task.startTime) return false;
              const taskHour = getHours(new Date(task.startTime));
              return taskHour >= 12;
            });
            
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDate = isToday(day);
            const isEveningNow = isTodayDate && getHours(new Date()) >= 12;
            
            return (
              <div 
                key={`${day.toString()}-evening`} 
                className={`h-24 border border-white/5 p-1.5 overflow-hidden ${
                  !isCurrentMonth ? 'bg-black' : 'bg-zinc-950'
                } ${isTodayDate ? 'bg-zinc-900 border-white/10' : ''} 
                ${isEveningNow ? 'bg-zinc-800' : ''}
                cursor-pointer hover:bg-zinc-900 transition-colors`}
                onClick={() => onTimeBlockClick && onTimeBlockClick(day, 15)}
              >
                {/* Period indicator */}
                <div className={`text-right text-xs mb-1.5 ${
                  isCurrentMonth 
                    ? isTodayDate 
                      ? 'font-medium text-white/90' 
                      : 'font-light text-white/70' 
                    : 'font-light text-white/30'
                }`}>
                  <div className="text-white/50">Evening</div>
                </div>
                
                {/* Events for this evening */}
                {eveningTasks.map(task => {
                  // Determine color based on priority
                  let colorClass = "bg-zinc-900 border-white/10 text-white/80";
                  if (task.priority === "high") {
                    colorClass = "bg-zinc-900 border-yellow-500/30 text-white/90";
                  } else if (task.priority === "low") {
                    colorClass = "bg-zinc-900 border-blue-500/20 text-white/70";
                  }
                  
                  return renderEvent(task, colorClass, true);
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Render month view (default grid calendar)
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
              } ${isTodayDate ? 'bg-zinc-900 border-white/10' : ''} 
              cursor-pointer hover:bg-zinc-900 transition-colors`}
              onClick={() => isCurrentMonth && onTimeBlockClick && onTimeBlockClick(day, 9)}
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
                
                return renderEvent(task, colorClass, true);
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
