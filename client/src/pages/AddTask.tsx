import { Plus } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AddTaskForm from "@/components/AddTaskForm";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { type Group, type InsertTask } from "@shared/schema";

export default function AddTask() {
  const [, setLocation] = useLocation();

  // Fetch groups for the form
  const { data: groups = [], isLoading: groupsLoading } = useQuery<Group[]>({
    queryKey: ["/api/groups"],
  });

  // Create task mutation
  const createTaskMutation = useMutation({
    mutationFn: (data: InsertTask) => apiRequest("POST", "/api/tasks", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setLocation("/"); // Redirect to home after successful creation
    },
  });

  const handleSubmit = (task: InsertTask) => {
    createTaskMutation.mutate(task);
  };

  const handleCancel = () => {
    setLocation("/");
  };

  if (groupsLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-background">
        <div className="text-muted-foreground">กำลังโหลด...</div>
      </div>
    );
  }

  return (
    <div className="h-full bg-background" data-testid="page-add-task">
      <div className="container mx-auto px-6 py-8 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Plus className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">เพิ่มงานใหม่</h1>
              <p className="text-muted-foreground">สร้างงานใหม่ให้กับตัวเอง</p>
            </div>
          </div>
        </div>

        {/* Add Task Form */}
        <AddTaskForm
          groups={groups}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        {/* Loading State */}
        {createTaskMutation.isPending && (
          <div className="mt-4 text-center text-muted-foreground">
            กำลังสร้างงาน...
          </div>
        )}

        {/* Error State */}
        {createTaskMutation.error && (
          <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-destructive text-sm">
              เกิดข้อผิดพลาด: {(createTaskMutation.error as Error).message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}