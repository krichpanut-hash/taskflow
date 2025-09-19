import { CheckSquare2, Plus, BarChart3, Settings, Calendar } from "lucide-react";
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

interface AppSidebarProps {
  taskCounts?: {
    total: number;
    active: number;
    completed: number;
  };
}

const menuItems = [
  {
    title: "All Tasks",
    icon: CheckSquare2,
    url: "/",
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
    title: "Calendar",
    icon: Calendar,
    url: "/calendar",
  },
  {
    title: "Settings",
    icon: Settings,
    url: "/settings",
  },
];

export function AppSidebar({ taskCounts }: AppSidebarProps) {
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
                    className="hover-elevate rounded-xl"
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