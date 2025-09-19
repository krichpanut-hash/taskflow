import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import TaskList from "./TaskList";
import GroupManager from "./GroupManager";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Settings, FolderOpen } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Task, type InsertTask, type Group, type InsertGroup } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function TaskManager() {
  // Initialize dark mode from localStorage or default to true
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("taskflow-dark-mode");
      return saved !== null ? JSON.parse(saved) : true;
    }
    return true;
  });
  const [activeTab, setActiveTab] = useState("tasks");
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  // Fetch data with react-query
  const { data: tasks = [], isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: groups = [], isLoading: groupsLoading } = useQuery<Group[]>({
    queryKey: ["/api/groups"],
  });

  // Theme toggle effect with localStorage persistence
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    // Save to localStorage
    localStorage.setItem("taskflow-dark-mode", JSON.stringify(isDark));
  }, [isDark]);

  // Toggle dark mode function
  const toggleDarkMode = () => {
    console.log("Toggling dark mode from", isDark, "to", !isDark);
    setIsDark(!isDark);
  };

  // Task mutations
  const createTaskMutation = useMutation({
    mutationFn: (data: InsertTask) => apiRequest("POST", "/api/tasks", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Task> }) =>
      apiRequest("PATCH", `/api/tasks/${id}`, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  // Group mutations
  const createGroupMutation = useMutation({
    mutationFn: (data: InsertGroup) => apiRequest("POST", "/api/groups", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
    },
  });

  const updateGroupMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<InsertGroup> }) =>
      apiRequest("PATCH", `/api/groups/${id}`, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
    },
  });

  const deleteGroupMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/groups/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  // Event handlers
  const handleToggleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateTaskMutation.mutate({ id, updates: { completed: !task.completed } });
    }
  };

  const handleDeleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const handleAddTask = (newTask: InsertTask) => {
    createTaskMutation.mutate(newTask);
  };

  const handleCreateGroup = (newGroup: InsertGroup) => {
    createGroupMutation.mutate(newGroup);
  };

  const handleUpdateGroup = (id: string, updates: Partial<InsertGroup>) => {
    updateGroupMutation.mutate({ id, updates });
  };

  const handleDeleteGroup = (id: string) => {
    deleteGroupMutation.mutate(id);
  };

  const taskCounts = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  // Calculate per-group task counts
  const groupTaskCounts = groups.reduce((acc, group) => {
    acc[group.id] = tasks.filter(task => task.groupId === group.id).length;
    return acc;
  }, {} as Record<string, number>);

  // Filter tasks based on selected group
  const filteredTasks = selectedGroupId 
    ? tasks.filter(task => task.groupId === selectedGroupId)
    : tasks;

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar 
          taskCounts={taskCounts} 
          groups={groups} 
          groupTaskCounts={groupTaskCounts}
          selectedGroupId={selectedGroupId}
          onGroupSelect={setSelectedGroupId}
        />
        
        <div className="flex flex-col flex-1">
          {/* Header */}
          <header className="flex items-center justify-between p-4 glass border-b border-border/50">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-foreground">
                  Liquid Glass Task Manager
                </h1>
              </div>
            </div>
            
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleDarkMode}
              className="hover-elevate rounded-full"
              data-testid="button-theme-toggle"
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
              <div className="border-b border-border/50 px-6 pt-6">
                <TabsList className="glass bg-card/50">
                  <TabsTrigger value="tasks" className="flex items-center gap-2" data-testid="tab-tasks">
                    <FolderOpen className="h-4 w-4" />
                    งาน
                  </TabsTrigger>
                  <TabsTrigger value="groups" className="flex items-center gap-2" data-testid="tab-groups">
                    <Settings className="h-4 w-4" />
                    จัดการกลุ่ม
                  </TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="tasks" className="mt-0 p-6">
                {tasksLoading || groupsLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-muted-foreground">กำลังโหลด...</div>
                  </div>
                ) : (
                  <TaskList
                    tasks={filteredTasks}
                    groups={groups}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDeleteTask}
                    onAddTask={handleAddTask}
                  />
                )}
              </TabsContent>
              
              <TabsContent value="groups" className="mt-0 p-6">
                {groupsLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-muted-foreground">กำลังโหลด...</div>
                  </div>
                ) : (
                  <GroupManager
                    groups={groups}
                  />
                )}
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}