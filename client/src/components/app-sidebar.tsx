import { CheckSquare2, Plus, BarChart3, Settings, Calendar, Folder, Palette } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { type Group, type Task } from "@shared/schema";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

interface AppSidebarProps {
  taskCounts?: {
    total: number;
    active: number;
    completed: number;
  };
  groups?: Group[];
  groupTaskCounts?: Record<string, number>;
  selectedGroupId?: string | null;
  onGroupSelect?: (groupId: string | null) => void;
}

const menuItems = [
  {
    title: "Calendar",
    icon: Calendar,
    url: "/",
  },
  {
    title: "Add Event",
    icon: Plus,
    url: "/calendar/add-event",
    indent: true,
  },
  {
    title: "All Tasks",
    icon: CheckSquare2,
    url: "/tasks",
  },
  {
    title: "Add Task", 
    icon: Plus,
    url: "/add",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    url: "/analytics",
  },
  {
    title: "Settings",
    icon: Settings,
    url: "/settings",
  },
];

const colorOptions = [
  { value: "blue", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { value: "green", className: "bg-green-500/20 text-green-400 border-green-500/30" },
  { value: "purple", className: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  { value: "red", className: "bg-red-500/20 text-red-400 border-red-500/30" },
  { value: "yellow", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  { value: "gray", className: "bg-gray-500/20 text-gray-400 border-gray-500/30" },
];

export function AppSidebar({ taskCounts, groups = [], groupTaskCounts = {}, selectedGroupId, onGroupSelect }: AppSidebarProps) {
  const [location] = useLocation();

  return (
    <Sidebar className="glass-sidebar">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <CheckSquare2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">TaskFlow</h2>
            <p className="text-xs text-muted-foreground">Liquid Glass</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground text-xs font-medium mb-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={location === item.url}
                    className={cn(
                      "hover-elevate rounded-xl",
                      item.indent && "ml-6 w-[calc(100%-1.5rem)] text-muted-foreground"
                    )}
                    data-testid={`link-${item.title.toLowerCase().replace(' ', '-')}`}
                  >
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* To-do Section */}
        <SidebarGroup className="mt-6">
          <SidebarGroupLabel className="text-muted-foreground text-xs font-medium mb-2">
            To-do
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {groups.length > 0 && (
              <div>
                <div className="text-muted-foreground text-xs font-medium mb-2 px-3">
                  กลุ่มงาน
                </div>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      className={cn("hover-elevate rounded-xl", selectedGroupId === null && "bg-accent/50")}
                      onClick={() => onGroupSelect?.(null)}
                      data-testid="link-all-groups"
                    >
                      <div className="flex items-center gap-3 w-full">
                        <Folder className="w-4 h-4" />
                        <span className="font-medium flex-1 truncate text-left">
                          งานทั้งหมด
                        </span>
                        <Badge 
                          variant="secondary" 
                          className="bg-primary/20 text-primary text-xs"
                          data-testid="badge-all-tasks"
                        >
                          {taskCounts?.total || 0}
                        </Badge>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  {groups.map((group) => {
                    const colorOption = colorOptions.find(c => c.value === group.color);
                    const isSelected = selectedGroupId === group.id;
                    
                    return (
                      <SidebarMenuItem key={group.id}>
                        <SidebarMenuButton 
                          className={cn("hover-elevate rounded-xl group", isSelected && "bg-accent/50")}
                          onClick={() => onGroupSelect?.(group.id)}
                          data-testid={`link-group-${group.id}`}
                        >
                          <div className="flex items-center gap-3 w-full">
                            <div className={cn("w-3 h-3 rounded-full", colorOption?.className)} />
                            <span className="font-medium flex-1 truncate text-left">
                              {group.name}
                            </span>
                            <Badge 
                              variant="secondary" 
                              className={cn("text-xs", colorOption?.className)}
                              data-testid={`badge-group-tasks-${group.id}`}
                            >
                              {groupTaskCounts[group.id] || 0}
                            </Badge>
                          </div>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </div>
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        {taskCounts && (
          <SidebarGroup className="mt-6">
            <SidebarGroupLabel className="text-muted-foreground text-xs font-medium mb-2">
              Overview
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="space-y-3 px-3">
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Tasks</span>
                    <Badge 
                      variant="secondary" 
                      className="bg-primary/20 text-primary"
                      data-testid="badge-total-tasks"
                    >
                      {taskCounts.total}
                    </Badge>
                  </div>
                </div>
                
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active</span>
                    <Badge 
                      variant="secondary" 
                      className="bg-yellow-500/20 text-yellow-400"
                      data-testid="badge-active-tasks"
                    >
                      {taskCounts.active}
                    </Badge>
                  </div>
                </div>
                
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Completed</span>
                    <Badge 
                      variant="secondary" 
                      className="bg-green-500/20 text-green-400"
                      data-testid="badge-completed-tasks"
                    >
                      {taskCounts.completed}
                    </Badge>
                  </div>
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}