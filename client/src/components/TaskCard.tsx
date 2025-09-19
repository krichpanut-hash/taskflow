import { CheckCircle2, Circle, Clock, Flag, Trash2, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { type Task, type Group } from "@shared/schema";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  group?: Group;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  high: "bg-red-500/20 text-red-400 border-red-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", 
  low: "bg-green-500/20 text-green-400 border-green-500/30",
};

const groupColors = {
  blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  green: "bg-green-500/20 text-green-400 border-green-500/30",
  purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30",
  yellow: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  gray: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

export default function TaskCard({ task, group, onToggleComplete, onDelete }: TaskCardProps) {
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < new Date() && !task.completed;
  
  return (
    <Card 
      className={cn(
        "glass-card hover-elevate transition-all duration-300 rounded-2xl",
        task.completed && "task-complete opacity-80"
      )}
      data-testid={`card-task-${task.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onToggleComplete(task.id)}
              className="shrink-0 h-6 w-6 rounded-full hover:bg-primary/20"
              data-testid={`button-toggle-${task.id}`}
            >
              {task.completed ? (
                <CheckCircle2 className="h-5 w-5 text-primary" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground" />
              )}
            </Button>
            <div className="flex-1 min-w-0">
              <h3 
                className={cn(
                  "font-semibold text-foreground leading-5",
                  task.completed && "line-through text-muted-foreground"
                )}
                data-testid={`text-title-${task.id}`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p 
                  className="text-sm text-muted-foreground mt-1 line-clamp-2"
                  data-testid={`text-description-${task.id}`}
                >
                  {task.description}
                </p>
              )}
            </div>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onDelete(task.id)}
            className="shrink-0 h-6 w-6 text-destructive hover:bg-destructive/20"
            data-testid={`button-delete-${task.id}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Badge 
              className={cn("text-xs", priorityColors[task.priority as keyof typeof priorityColors])}
              data-testid={`badge-priority-${task.id}`}
            >
              <Flag className="h-3 w-3 mr-1" />
              {task.priority}
            </Badge>
            {group && (
              <Badge 
                className={cn("text-xs", groupColors[group.color as keyof typeof groupColors])}
                data-testid={`badge-group-${task.id}`}
              >
                <Folder className="h-3 w-3 mr-1" />
                {group.name}
              </Badge>
            )}
          </div>
          
          {dueDate && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span 
                className={cn(
                  isOverdue && "text-destructive font-medium"
                )}
                data-testid={`text-due-date-${task.id}`}
              >
                {dueDate.toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}