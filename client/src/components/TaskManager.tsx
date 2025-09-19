import { useState, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import TaskList from "./TaskList";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { type Task, type InsertTask, type Group } from "@shared/schema";

export default function TaskManager() {
  const [isDark, setIsDark] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);

  // TODO: remove mock functionality - initialize with demo data
  useEffect(() => {
    const demoGroups: Group[] = [
      {
        id: "group-1",
        name: "การปฏิบัติงาน",
        description: "งานที่ต้องทำในที่ทำงาน",
        color: "blue",
        createdAt: new Date(),
      },
      {
        id: "group-2",
        name: "เรื่องที่ต้องเรียน",
        description: "หัวข้อที่ต้องศึกษาและเรียนรู้",
        color: "green",
        createdAt: new Date(),
      },
      {
        id: "group-3",
        name: "หุ้นที่ต้องศึกษา",
        description: "ข้อมูลหุ้นและการลงทุนที่ต้องวิเคราะห์",
        color: "purple",
        createdAt: new Date(),
      },
    ];

    const demoTasks: Task[] = [
      {
        id: "1",
        title: "Design liquid glass interface",
        description: "Create a modern glass morphism design for the task manager with translucent elements and smooth animations",
        completed: true,
        groupId: "group-1",
        priority: "high",
        dueDate: new Date(),
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Implement task filtering",
        description: "Add filters for all, active, and completed tasks with smooth transitions",
        completed: false,
        groupId: "group-1",
        priority: "medium",
        dueDate: new Date(Date.now() + 86400000),
        createdAt: new Date(Date.now() - 3600000),
      },
      {
        id: "3",
        title: "เรียน React และ TypeScript",
        description: "ศึกษา React hooks และ TypeScript fundamentals",
        completed: false,
        groupId: "group-2",
        priority: "high",
        dueDate: new Date(Date.now() + 172800000),
        createdAt: new Date(Date.now() - 7200000),
      },
      {
        id: "4",
        title: "วิเคราะห์หุ้น PTT",
        description: "ศึกษาข้อมูลพื้นฐานและเทคนิคของหุ้น PTT",
        completed: false,
        groupId: "group-3",
        priority: "medium",
        dueDate: new Date(Date.now() + 259200000),
        createdAt: new Date(Date.now() - 10800000),
      },
    ];

    setGroups(demoGroups);
    setTasks(demoTasks);
  }, []);

  // Theme toggle effect
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const handleToggleComplete = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  const handleAddTask = (newTask: InsertTask) => {
    const task: Task = {
      ...newTask,
      description: newTask.description ?? null,
      completed: newTask.completed ?? false,
      priority: newTask.priority ?? "medium",
      dueDate: newTask.dueDate ?? null,
      groupId: newTask.groupId ?? null,
      id: Date.now().toString(), // TODO: use proper ID generation
      createdAt: new Date(),
    };
    setTasks(prevTasks => [task, ...prevTasks]);
  };

  const taskCounts = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar taskCounts={taskCounts} />
        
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
              onClick={() => setIsDark(!isDark)}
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
          <main className="flex-1 overflow-auto p-6">
            <TaskList
              tasks={tasks}
              groups={groups}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onAddTask={handleAddTask}
            />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}