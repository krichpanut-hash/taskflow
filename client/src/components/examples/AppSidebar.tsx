import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from '../app-sidebar';

export default function AppSidebarExample() {
  // TODO: remove mock functionality
  const sampleTaskCounts = {
    total: 12,
    active: 8,
    completed: 4,
  };

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar taskCounts={sampleTaskCounts} />
        <div className="flex-1 p-6">
          <h2 className="text-xl font-semibold text-foreground">Main Content Area</h2>
          <p className="text-muted-foreground mt-2">
            This shows how the sidebar integrates with the main content area.
          </p>
        </div>
      </div>
    </SidebarProvider>
  );
}