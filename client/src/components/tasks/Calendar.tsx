import { useState, useEffect, useRef } from "react";
import { Task } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, 
  format, isSameMonth, isToday, isPast, isFuture, 
  addHours, isSameDay, isWithinInterval,
  differenceInMinutes, getHours, getMinutes, setHours, setMinutes
} from "date-fns";
import { Video, ZoomIn, ZoomOut, ChevronLeft } from "lucide-react";

interface CalendarProps {
  currentDate: Date;
  view: "month";
  zoomedDay: Date | null;
  getTasksForDate: (date: Date) => Task[];
  isLoading: boolean;
  onTimeBlockClick?: (date: Date, hour?: number, durationHours?: number, durationDays?: number) => void;
  onDayZoom?: (date: Date) => void;
  onZoomOut?: () => void;
}

export default function Calendar({ 
  currentDate, 
  view, 
  zoomedDay, 
  getTasksForDate, 
  isLoading, 
  onTimeBlockClick,
  onDayZoom,
  onZoomOut
}: CalendarProps) {
  const [calendarDays, setCalendarDays] = useState<Date[]>([]);
  
  // States for drag selection in day view (hours)
  const [isDraggingHours, setIsDraggingHours] = useState(false);
  const [hourDragStart, setHourDragStart] = useState<number | null>(null);
  const [hourDragEnd, setHourDragEnd] = useState<number | null>(null);
  
  // States for drag selection in month view (days)
  const [isDraggingDays, setIsDraggingDays] = useState(false);
  const [dayDragStart, setDayDragStart] = useState<Date | null>(null);
  const [dayDragEnd, setDayDragEnd] = useState<Date | null>(null);
  
  const [isZooming, setIsZooming] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  
  // Add dragging indicator to document body for cursor change
  useEffect(() => {
    if (isDraggingDays || isDraggingHours) {
      document.body.classList.add('cursor-grabbing');
      document.body.classList.add('calendar-dragging'); // Add class to prevent text selection
      
      // Add global CSS rule for dragging state
      const style = document.createElement('style');
      style.id = 'drag-style';
      style.innerHTML = `
        .calendar-day.is-selected, .calendar-hour.is-selected {
          background-color: rgb(var(--primary) / 0.2) !important;
          border-color: rgb(var(--primary) / 0.5) !important;
          transition: background-color 0.1s ease-in-out !important;
        }
        
        .calendar-dragging {
          user-select: none !important; /* Prevent text selection during drag */
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
        }
      `;
      document.head.appendChild(style);
    } else {
      document.body.classList.remove('cursor-grabbing');
      document.body.classList.remove('calendar-dragging');
      const style = document.getElementById('drag-style');
      if (style) style.remove();
    }
    
    return () => {
      document.body.classList.remove('cursor-grabbing');
      document.body.classList.remove('calendar-dragging');
      const style = document.getElementById('drag-style');
      if (style) style.remove();
    };
  }, [isDraggingDays, isDraggingHours]);
  
  // Generate calendar days for month view
  useEffect(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);
    const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
    
    setCalendarDays(days);
  }, [currentDate]);
  
  // Handle mouseup events to complete dragging operations
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      // Hour dragging in day view
      if (isDraggingHours && hourDragStart !== null && hourDragEnd !== null) {
        const startHour = Math.min(hourDragStart, hourDragEnd);
        const endHour = Math.max(hourDragStart, hourDragEnd);
        
        // Calculate duration in hours
        const durationHours = endHour - startHour + 1;
        
        // Create a date at the start hour
        if (onTimeBlockClick && zoomedDay) {
          const date = new Date(zoomedDay);
          date.setHours(startHour);
          date.setMinutes(0);
          
          // Open task dialog with the time range
          onTimeBlockClick(date, startHour, durationHours);
        }
      }
      
      // Day dragging in month view
      if (isDraggingDays && dayDragStart && dayDragEnd) {
        // Process the selection
        const startDate = new Date(
          dayDragStart < dayDragEnd ? dayDragStart : dayDragEnd
        );
        const endDate = new Date(
          dayDragStart < dayDragEnd ? dayDragEnd : dayDragStart
        );
        
        // Calculate duration in days
        const durationDays = Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        
        // Open task dialog with multi-day selection
        if (onTimeBlockClick) {
          onTimeBlockClick(startDate, 9, 0, durationDays);
        }
      }
      
      // Reset all drag states
      setIsDraggingHours(false);
      setHourDragStart(null);
      setHourDragEnd(null);
      
      setIsDraggingDays(false);
      setDayDragStart(null);
      setDayDragEnd(null);
    };
    
    // Add global mouseup listener
    document.addEventListener('mouseup', handleGlobalMouseUp);
    
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [
    isDraggingHours, hourDragStart, hourDragEnd,
    isDraggingDays, dayDragStart, dayDragEnd,
    zoomedDay, onTimeBlockClick
  ]);
  
  // Format event time for display
  const formatEventTime = (dateStr: string | Date) => {
    const date = new Date(dateStr);
    return format(date, "h:mm a");
  };
  
  // Get meeting status indicator
  const getMeetingStatus = (task: Task): { isLive: boolean; color: string } => {
    if (task.taskType !== 'event' || !task.startTime) {
      return { isLive: false, color: 'bg-gray-500' };
    }
    
    const startTime = new Date(task.startTime);
    const endTime = task.endTime ? new Date(task.endTime) : null;
    
    if (isPast(startTime) && (!endTime || isFuture(endTime))) {
      return { isLive: true, color: 'bg-green-500' };
    }
    
    return { isLive: false, color: 'bg-red-500' };
  };
  
  // Render a single calendar event
  const renderEvent = (task: Task, colorClass: string = "bg-zinc-900 border-white/10", compact: boolean = false) => {
    let timeDisplay = "";
    
    if (task.startTime && task.endTime) {
      timeDisplay = `${formatEventTime(task.startTime)}-${formatEventTime(task.endTime)}`;
    } else if (task.startTime) {
      timeDisplay = formatEventTime(task.startTime);
    }
    
    const meetingStatus = task.taskType === 'event' ? getMeetingStatus(task) : null;
    
    const platformLabels: Record<string, string> = {
      'zoom': 'Zoom',
      'google_meet': 'Meet',
      'teams': 'Teams',
      'other': 'Meeting'
    };
    
    if (compact) {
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
  
  // Get tasks grouped by time for a zoomed in day view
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
  
  // Handle zoom in on a day
  const handleDayZoom = (date: Date) => {
    if (onDayZoom) {
      setIsZooming(true);
      onDayZoom(date);
    }
  };
  
  // Handle zoom out to month view
  const handleZoomOut = () => {
    if (onZoomOut) {
      setIsZooming(true);
      onZoomOut();
    }
  };
  
  // Days of week header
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
  
  // Render day zoomed view (EXACTLY like month view but with hours)
  if (zoomedDay) {
    const dayTasks = getTasksByHour(zoomedDay);
    
    // Create an array of hours (0-23) to display in a grid exactly like month view
    // We'll focus on working hours (7am-9pm) and arrange them in a grid
    const hoursList = Array.from({ length: 24 }).map((_, i) => i);
    
    // Generate labels for hours (first row of the grid)
    const hourLabels = hoursList.slice(0, 7).map(hour => {
      const time = new Date(zoomedDay);
      time.setHours(hour, 0, 0, 0);
      return format(time, "h a");
    });
    
    return (
      <div ref={calendarRef} className="space-y-4 relative">
        <div className="flex justify-center items-center mb-3">
          <div className="text-center font-light text-white/80">
            {format(zoomedDay, "EEEE, MMMM d, yyyy")}
          </div>
        </div>
        
        {/* Hours grid - exactly like days grid in month view */}
        <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-white/5 bg-black">
          {hoursList.map(hour => {
            // Create a time object for this hour
            const time = new Date(zoomedDay);
            time.setHours(hour, 0, 0, 0);
            
            // Find tasks for this hour
            const tasksInHour = dayTasks.filter(task => {
              if (!task.startTime) return false;
              const taskHour = getHours(new Date(task.startTime));
              return taskHour === hour;
            });
            
            const isCurrentHour = isToday(zoomedDay) && getHours(new Date()) === hour;
            const isWorkingHour = hour >= 7 && hour <= 21; // Consider 7am-9pm as working hours
            const isSelected = isDraggingHours && 
              hourDragStart !== null && 
              hourDragEnd !== null &&
              hour >= Math.min(hourDragStart, hourDragEnd) && 
              hour <= Math.max(hourDragStart, hourDragEnd);
            
            return (
              <div 
                key={hour} 
                className={`calendar-hour h-24 border border-white/5 p-1.5 overflow-hidden transition-colors ${
                  !isWorkingHour ? 'bg-black' : 'bg-zinc-950'
                } ${isCurrentHour ? 'bg-zinc-900 border-white/10' : ''} 
                ${isSelected ? 'bg-primary/20 border-primary/50 is-selected' : ''}
                cursor-pointer hover:bg-zinc-900`}
                onMouseDown={(e) => {
                  e.preventDefault(); // Prevent text selection
                  if (isWorkingHour) {
                    setIsDraggingHours(true);
                    setHourDragStart(hour);
                    setHourDragEnd(hour);
                  }
                }}
                onMouseOver={(e) => {
                  if (isDraggingHours && isWorkingHour) {
                    e.preventDefault(); // Prevent text selection during drag
                    setHourDragEnd(hour);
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
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  
  // Render month view (default grid calendar)
  return (
    <div ref={calendarRef} className="space-y-4">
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
          
          // Check if this day is within the dragged selection
          const isSelected = isDraggingDays && 
            dayDragStart !== null && 
            dayDragEnd !== null && (
              isSameDay(day, dayDragStart) || 
              isSameDay(day, dayDragEnd) || 
              (isWithinInterval(day, {
                start: dayDragStart < dayDragEnd ? dayDragStart : dayDragEnd,
                end: dayDragStart < dayDragEnd ? dayDragEnd : dayDragStart
              }))
            );
          
          return (
            <div 
              key={day.toString()} 
              className={`calendar-day h-24 border border-white/5 p-1.5 overflow-hidden ${
                !isCurrentMonth ? 'bg-black' : 'bg-zinc-950'
              } ${isTodayDate ? 'bg-zinc-900 border-white/10' : ''} 
              ${isSelected ? 'bg-primary/20 border-primary/50 is-selected' : ''}
              cursor-pointer hover:bg-zinc-900 transition-colors group`}
              onMouseDown={(e) => {
                if (isCurrentMonth) {
                  setIsDraggingDays(true);
                  setDayDragStart(day);
                  setDayDragEnd(day);
                  e.preventDefault(); // Prevent text selection
                }
              }}
              onMouseOver={(e) => {
                if (isDraggingDays && isCurrentMonth) {
                  e.preventDefault(); // Prevent text selection during drag
                  setDayDragEnd(day);
                }
              }}
            >
              {/* Day number with zoom icon on hover */}
              <div className="flex justify-between items-center mb-1.5">
                <div className={`text-xs ${
                  isCurrentMonth 
                    ? isTodayDate 
                      ? 'font-medium text-white' 
                      : 'font-light text-white/70' 
                    : 'font-light text-white/30'
                }`}>
                  {format(day, "d")}
                </div>
                
                {/* Zoom icon appears on hover */}
                <button 
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDayZoom(day);
                  }}
                >
                  <ZoomIn className="h-3 w-3 text-white/50 hover:text-white/90" />
                </button>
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