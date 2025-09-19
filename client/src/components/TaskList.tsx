import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import TaskCard from "./TaskCard";
import AddTaskForm from "./AddTaskForm";
import { type Task, type InsertTask, type Group } from "@shared/schema";

interface TaskListProps {
  tasks: Task[];
  groups: Group[];
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onAddTask: (task: InsertTask) => void;
}

type FilterType = "all" | "active" | "completed";

export default function TaskList({ tasks, groups, onToggleComplete, onDelete, onAddTask }: TaskListProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = 
      filter === "all" || 
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);
    
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false;

    return matchesFilter && matchesSearch;
  });

  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  const handleAddTask = (task: InsertTask) => {
    onAddTask(task);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6" data-testid="container-task-list">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground liquid-gradient bg-clip-text">
            Task Manager
          </h1>
          <p className="text-muted-foreground mt-1">
            Organize your tasks with liquid glass elegance
          </p>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover-elevate"
          data-testid="button-add-task"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      {/* Add Task Form */}
      {showAddForm && (
        <AddTaskForm 
          groups={groups}
          onSubmit={handleAddTask}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {/* Search and Filters */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 glass border-border/50 focus:border-primary/50"
              data-testid="input-search"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-1">
              {(["all", "active", "completed"] as const).map((filterType) => (
                <Button
                  key={filterType}
                  variant={filter === filterType ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter(filterType)}
                  className="hover-elevate"
                  data-testid={`button-filter-${filterType}`}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs"
                  >
                    {taskCounts[filterType]}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTasks.length === 0 ? (
          <div className="col-span-full">
            <div className="glass-card rounded-2xl p-12 text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-muted/30 flex items-center justify-center mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {searchQuery ? "No tasks found" : 
                 filter === "completed" ? "No completed tasks" :
                 filter === "active" ? "No active tasks" : "No tasks yet"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery ? "Try adjusting your search query" :
                 filter === "completed" ? "Complete some tasks to see them here" :
                 "Create your first task to get started"}
              </p>
              {!searchQuery && filter === "all" && (
                <Button 
                  onClick={() => setShowAddForm(true)}
                  className="bg-primary hover-elevate"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Task
                </Button>
              )}
            </div>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const taskGroup = groups?.find(g => g.id === task.groupId);
            return (
              <TaskCard
                key={task.id}
                task={task}
                group={taskGroup}
                onToggleComplete={onToggleComplete}
                onDelete={onDelete}
              />
            );
          })
        )}
      </div>
    </div>
  );
}