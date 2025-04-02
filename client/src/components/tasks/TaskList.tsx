import { Task } from "@shared/schema";
import { Checkbox } from "@/components/ui/checkbox";
import { format } from "date-fns";
import { Plus } from "lucide-react";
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
        <h3 className="text-sm font-medium text-foreground mb-3">Today's Tasks</h3>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center">
              <Skeleton className="h-4 w-4 mr-2" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  const incompleteTask = tasks.filter(task => !task.isCompleted);
  const completedTasks = tasks.filter(task => task.isCompleted);
  
  // Get badge for task based on priority or due time
  const getTaskBadge = (task: Task) => {
    if (task.dueDate) {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-accent/30 text-accent-foreground">
          {format(new Date(task.dueDate), "h:mm a")}
        </span>
      );
    }
    
    if (task.priority === "high") {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-accent/30 text-accent-foreground">
          High Priority
        </span>
      );
    }
    
    if (task.isCompleted) {
      return (
        <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-muted/60 text-muted-foreground">
          Completed
        </span>
      );
    }
    
    return null;
  };

  return (
    <div>
      <h3 className="text-sm font-medium text-foreground mb-3">Today's Tasks</h3>
      <div className="space-y-3">
        {incompleteTask.length === 0 && completedTasks.length === 0 ? (
          <div className="text-sm text-muted-foreground text-center py-2">
            No tasks for today. Create a new task to get started.
          </div>
        ) : (
          <>
            {/* Incomplete tasks */}
            {incompleteTask.map(task => (
              <div key={task.id} className="flex items-center group">
                <Checkbox 
                  checked={task.isCompleted === true}
                  onCheckedChange={() => onToggleTask(task.id, Boolean(task.isCompleted))}
                  className="h-4 w-4 text-primary transition-colors"
                />
                <span className="ml-2 text-sm text-foreground group-hover:text-primary transition-colors duration-200">{task.title}</span>
                {getTaskBadge(task)}
              </div>
            ))}
            
            {/* Completed tasks */}
            {completedTasks.length > 0 && (
              <div className="mt-4 pt-2 border-t border-border/30">
                {completedTasks.map(task => (
                  <div key={task.id} className="flex items-center group">
                    <Checkbox 
                      checked={task.isCompleted === true}
                      onCheckedChange={() => onToggleTask(task.id, Boolean(task.isCompleted))}
                      className="h-4 w-4 text-muted-foreground transition-colors"
                    />
                    <span className="ml-2 text-sm text-muted-foreground line-through">{task.title}</span>
                    {getTaskBadge(task)}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        
        <button className="text-sm text-primary hover:text-primary/80 font-medium flex items-center transition-colors mt-4">
          <Plus className="h-4 w-4 mr-1" />
          Add new task
        </button>
      </div>
    </div>
  );
}
