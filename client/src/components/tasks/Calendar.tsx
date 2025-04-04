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

  // Render day view (grid style exactly like month view but with hours)
  if (view === "day") {
    const timeSlots = generateTimeSlots();
    const dayTasks = getTasksByHour(currentDate);
    
    // Use a 7-column grid for consistency with month view
    // We'll display 7 hours per row for 2 rows (14 hours total)
    const hoursPerRow = 7;
    
    // Hours header labels (similar to days of week in month view)
    const hourHeaders = ["7 AM", "8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM"];
    const hourHeaders2 = ["2 PM", "3 PM", "4 PM", "5 PM", "6 PM", "7 PM", "8 PM"];
    
    return (
      <div className="relative">
        <div className="text-center mb-3 font-light text-white/80">
          {format(currentDate, "EEEE, MMMM d, yyyy")}
        </div>
        
        {/* Hours header - first row (7am-1pm) */}
        <div className="grid grid-cols-7 gap-px mb-2">
          {hourHeaders.map((hourLabel, index) => (
            <div key={index} className="text-xs font-light text-white/50 text-center">{hourLabel}</div>
          ))}
        </div>
        
        {/* First row hours (7am-1pm) */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black mb-4">
          {timeSlots.slice(0, 7).map((time, index) => {
            const hour = 7 + index;
            const isDraggedOver = isDragging && 
              dragStartHour !== null && 
              hour >= Math.min(dragStartHour, dragEndHour || dragStartHour) && 
              hour <= Math.max(dragStartHour, dragEndHour || dragStartHour);
            
            // Find tasks for this hour
            const tasksInHour = dayTasks.filter(task => {
              if (!task.startTime) return false;
              const taskHour = getHours(new Date(task.startTime));
              return taskHour === hour;
            });
            
            const isCurrentHour = isSameDay(currentDate, new Date()) && getHours(new Date()) === hour;
            
            return (
              <div 
                key={index} 
                className={`h-24 border border-white/5 p-1.5 overflow-hidden
                  ${isDraggedOver ? 'bg-white/10' : 'bg-zinc-950'} 
                  ${isCurrentHour ? 'bg-zinc-900 border-white/10' : ''}
                  cursor-pointer hover:bg-zinc-900 transition-colors`}
                onClick={() => onTimeBlockClick && onTimeBlockClick(currentDate, hour)}
                onMouseDown={() => {
                  setIsDragging(true);
                  setDragStartHour(hour);
                  setDragEndHour(hour);
                }}
                onMouseOver={() => {
                  if (isDragging) {
                    setDragEndHour(hour);
                  }
                }}
                onMouseUp={() => {
                  if (isDragging && dragStartHour !== null && dragEndHour !== null) {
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
                {/* Hour label (like day number in month view) */}
                <div className="text-right text-xs mb-1.5 font-light text-white/70">
                  {format(time, "h:mm")}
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
        
        {/* Hours header - second row (2pm-8pm) */}
        <div className="grid grid-cols-7 gap-px mb-2">
          {hourHeaders2.map((hourLabel, index) => (
            <div key={index} className="text-xs font-light text-white/50 text-center">{hourLabel}</div>
          ))}
        </div>
        
        {/* Second row hours (2pm-8pm) */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black">
          {Array.from({ length: 7 }).map((_, index) => {
            const hour = 14 + index; // Start at 2 PM (14:00)
            // Create a new date at the target hour
            const time = new Date(currentDate);
            time.setHours(hour, 0, 0, 0);
            const isDraggedOver = isDragging && 
              dragStartHour !== null && 
              hour >= Math.min(dragStartHour, dragEndHour || dragStartHour) && 
              hour <= Math.max(dragStartHour, dragEndHour || dragStartHour);
            
            // Find tasks for this hour
            const tasksInHour = dayTasks.filter(task => {
              if (!task.startTime) return false;
              const taskHour = getHours(new Date(task.startTime));
              return taskHour === hour;
            });
            
            const isCurrentHour = isSameDay(currentDate, new Date()) && getHours(new Date()) === hour;
            
            return (
              <div 
                key={index} 
                className={`h-24 border border-white/5 p-1.5 overflow-hidden
                  ${isDraggedOver ? 'bg-white/10' : 'bg-zinc-950'} 
                  ${isCurrentHour ? 'bg-zinc-900 border-white/10' : ''}
                  cursor-pointer hover:bg-zinc-900 transition-colors`}
                onClick={() => onTimeBlockClick && onTimeBlockClick(currentDate, hour)}
                onMouseDown={() => {
                  setIsDragging(true);
                  setDragStartHour(hour);
                  setDragEndHour(hour);
                }}
                onMouseOver={() => {
                  if (isDragging) {
                    setDragEndHour(hour);
                  }
                }}
                onMouseUp={() => {
                  if (isDragging && dragStartHour !== null && dragEndHour !== null) {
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
                {/* Hour label (like day number in month view) */}
                <div className="text-right text-xs mb-1.5 font-light text-white/70">
                  {format(time, "h:mm")}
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
        
        {/* Show a "No events today" message if there are no tasks */}
        {dayTasks.length === 0 && (
          <div className="absolute top-1/3 left-0 right-0 text-center text-sm text-white/30">
            No events today
          </div>
        )}
      </div>
    );
  }
  
  // Render week view with consistent grid styling
  if (view === "week") {
    const weekDays = calendarDays;

    return (
      <div>
        {/* Week header */}
        <div className="grid grid-cols-7 gap-px mb-2">
          {weekDays.map((day, index) => (
            <div 
              key={index} 
              className={`text-center text-sm py-1 ${
                isToday(day) ? 'text-white bg-zinc-900 rounded-md' : 'text-white/70'
              }`}
            >
              <div className="text-xs font-medium">{daysOfWeek[getDay(day)]}</div>
              <div className="text-lg font-light">{format(day, "d")}</div>
            </div>
          ))}
        </div>
        
        {/* Week days grid - styled to match month view */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black">
          {weekDays.map((day, index) => {
            const dayTasks = getTasksForDate(day);
            const isTodayDate = isToday(day);
            
            return (
              <div 
                key={day.toString()} 
                className={`border border-white/5 p-2 overflow-y-auto min-h-[250px] cursor-pointer
                  ${isTodayDate ? 'bg-zinc-900 border-white/10' : 'bg-zinc-950'} 
                  hover:bg-zinc-900 transition-colors`}
                onClick={() => onTimeBlockClick && onTimeBlockClick(day, 9)}
              >
                {/* Day date - small indicator at the top right */}
                <div className="text-right text-xs mb-2 font-light text-white/70">
                  {format(day, "eee d")}
                </div>
                
                {/* Events for this day */}
                {dayTasks.length === 0 ? (
                  <div className="h-[80%] flex items-center justify-center text-xs text-white/30">
                    No events
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {dayTasks.map(task => {
                      // Show compact times
                      let timeLabel = "";
                      if (task.startTime) {
                        timeLabel = format(new Date(task.startTime), "h:mm a");
                        if (task.endTime) {
                          timeLabel += ` - ${format(new Date(task.endTime), "h:mm a")}`;
                        }
                      }
                      
                      // Determine color based on priority
                      let colorClass = "bg-zinc-900 border-white/10 text-white/80";
                      if (task.priority === "high") {
                        colorClass = "bg-zinc-900 border-yellow-500/30 text-white/90";
                      } else if (task.priority === "low") {
                        colorClass = "bg-zinc-900 border-blue-500/20 text-white/70";
                      }
                      
                      // For week view, we can show slightly more details than month view
                      return (
                        <div key={task.id} className={`px-2 py-1.5 rounded border-l-2 text-xs ${colorClass}`}>
                          <div className="truncate text-white/90 font-medium">{task.title}</div>
                          {timeLabel && (
                            <div className="flex items-center text-white/60 text-[10px] mt-1">
                              <Clock className="h-2.5 w-2.5 mr-1" />
                              {timeLabel}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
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
