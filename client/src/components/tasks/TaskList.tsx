import { Task } from "@shared/schema";
import { Checkbox } from "@/components/ui/checkbox";
import { format, isFuture, isPast, isToday } from "date-fns";
import { Calendar, Link, Plus, Video } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  onToggleTask: (taskId: number, isCompleted: boolean) => void;
}

export default function TaskList({ tasks, isLoading, onToggleTask }: TaskListProps) {
  if (isLoading) {
    return (
      <div>
        <h3 className="text-sm font-light text-white mb-3">Today's Tasks</h3>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center">
              <Skeleton className="h-4 w-4 mr-2 bg-white/5" />
              <Skeleton className="h-4 w-full bg-white/5" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  const incompleteTask = tasks.filter(task => !task.isCompleted);
  const completedTasks = tasks.filter(task => task.isCompleted);
  
  // Get meeting status
  const getMeetingStatus = (task: Task) => {
    if (task.taskType !== 'event' || !task.startTime || !task.meetingPlatform) return null;
    
    const now = new Date();
    const startTime = new Date(task.startTime);
    const endTime = task.endTime ? new Date(task.endTime) : null;
    
    // If the meeting is happening now (started but not ended)
    if (isPast(startTime) && (!endTime || isFuture(endTime))) {
      return (
        <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-2 py-0.5 rounded-sm text-xs">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          <span>Live</span>
        </div>
      );
    }
    
    // If the meeting is today but not started yet
    if (isToday(startTime) && isFuture(startTime)) {
      return (
        <div className="flex items-center gap-1 bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-sm text-xs">
          <Calendar className="w-3 h-3" />
          <span>Today</span>
        </div>
      );
    }
    
    // If the meeting is in the future
    if (isFuture(startTime)) {
      return (
        <div className="flex items-center gap-1 bg-zinc-800 text-white/60 px-2 py-0.5 rounded-sm text-xs">
          <Calendar className="w-3 h-3" />
          <span>Upcoming</span>
        </div>
      );
    }
    
    // If the meeting is past
    return (
      <div className="flex items-center gap-1 bg-zinc-800 text-white/40 px-2 py-0.5 rounded-sm text-xs">
        <span>Ended</span>
      </div>
    );
  };
  
  // Get badge for task based on priority or due time
  const getTaskBadge = (task: Task) => {
    // For meetings with platform and link, show special indicator
    if (task.taskType === 'event' && task.meetingPlatform && task.meetingLink) {
      const platformLabels = {
        'zoom': 'Zoom',
        'google_meet': 'Meet',
        'teams': 'Teams',
        'other': 'Meeting'
      };
      
      const platformLabel = platformLabels[task.meetingPlatform as keyof typeof platformLabels] || 'Meeting';
      
      return (
        <div className="ml-auto flex items-center gap-2">
          {getMeetingStatus(task)}
          <a 
            href={task.meetingLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs bg-zinc-900 hover:bg-zinc-800 text-white/60 hover:text-white transition-colors border border-white/5 focus:outline-none focus:ring-1 focus:ring-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <Video className="w-3 h-3" />
            {platformLabel}
          </a>
        </div>
      );
    }
    
    // If task has start and end times
    if (task.startTime && task.endTime) {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-light bg-black text-white/60 border border-white/5">
          {format(new Date(task.startTime), "h:mm a")} - {format(new Date(task.endTime), "h:mm a")}
        </span>
      );
    }
    // If task has only start time
    else if (task.startTime) {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-light bg-black text-white/60 border border-white/5">
          {format(new Date(task.startTime), "h:mm a")}
        </span>
      );
    }
    
    if (task.priority === "high") {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-light bg-black text-yellow-500/70 border border-yellow-500/20">
          High Priority
        </span>
      );
    }
    
    if (task.isCompleted) {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-light bg-black text-white/40 border border-white/5">
          Completed
        </span>
      );
    }
    
    return null;
  };

  return (
    <div>
      <h3 className="text-sm font-light text-white mb-3">Today's Tasks</h3>
      <div className="space-y-3">
        {incompleteTask.length === 0 && completedTasks.length === 0 ? (
          <div className="text-sm text-white/50 text-center py-2">
            No tasks for today. Create a new task to get started.
          </div>
        ) : (
          <>
            {/* Incomplete tasks */}
            {incompleteTask.map(task => (
              <div key={task.id} className="flex items-center group py-1.5 px-2 rounded hover:bg-zinc-950 transition-colors">
                <Checkbox 
                  checked={task.isCompleted === true}
                  onCheckedChange={() => onToggleTask(task.id, Boolean(task.isCompleted))}
                  className="h-4 w-4 border-white/20 text-white/80 transition-colors"
                />
                <span className="ml-2 text-sm text-white/90 group-hover:text-white transition-colors duration-200">{task.title}</span>
                {getTaskBadge(task)}
              </div>
            ))}
            
            {/* Completed tasks */}
            {completedTasks.length > 0 && (
              <div className="mt-4 pt-2 border-t border-white/5">
                {completedTasks.map(task => (
                  <div key={task.id} className="flex items-center group py-1.5 px-2 rounded opacity-70 hover:opacity-100 transition-all">
                    <Checkbox 
                      checked={task.isCompleted === true}
                      onCheckedChange={() => onToggleTask(task.id, Boolean(task.isCompleted))}
                      className="h-4 w-4 border-white/10 text-white/40 transition-colors"
                    />
                    <span className="ml-2 text-sm text-white/40 line-through">{task.title}</span>
                    {getTaskBadge(task)}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        
        <button className="text-sm text-white/60 hover:text-white/90 font-light flex items-center transition-colors mt-4 bg-black py-1.5 px-3 rounded-md border border-white/5 hover:border-white/10">
          <Plus className="h-3.5 w-3.5 mr-1.5 opacity-70" />
          Add new task
        </button>
      </div>
    </div>
  );
}
