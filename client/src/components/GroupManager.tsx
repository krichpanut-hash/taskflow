import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Plus, Folder, Edit3, Trash2, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { type Group, type InsertGroup } from "@shared/schema";
import { cn } from "@/lib/utils";
import { apiRequest, queryClient } from "@/lib/queryClient";


const colorOptions = [
  { value: "blue", label: "น้ำเงิน", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { value: "green", label: "เขียว", className: "bg-green-500/20 text-green-400 border-green-500/30" },
  { value: "purple", label: "ม่วง", className: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  { value: "red", label: "แดง", className: "bg-red-500/20 text-red-400 border-red-500/30" },
  { value: "yellow", label: "เหลือง", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  { value: "gray", label: "เทา", className: "bg-gray-500/20 text-gray-400 border-gray-500/30" },
];

export default function GroupManager({ groups }: { groups: Group[] }) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);

  // Group mutations
  const createGroupMutation = useMutation({
    mutationFn: (data: InsertGroup) => {
      console.log("Creating group:", data);
      return apiRequest("POST", "/api/groups", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
      setShowCreateForm(false);
    },
  });

  const updateGroupMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<InsertGroup> }) =>
      apiRequest("PATCH", `/api/groups/${id}`, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
      setEditingGroup(null);
    },
  });

  const deleteGroupMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/groups/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  return (
    <div className="space-y-6" data-testid="container-group-manager">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">จัดการกลุ่มงาน</h2>
          <p className="text-muted-foreground mt-1">
            สร้างและจัดการกลุ่มงานของคุณ
          </p>
        </div>
        <Dialog open={showCreateForm} onOpenChange={setShowCreateForm}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover-elevate" data-testid="button-add-group">
              <Plus className="h-4 w-4 mr-2" />
              สร้างกลุ่มใหม่
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card">
            <DialogHeader>
              <DialogTitle className="text-foreground">สร้างกลุ่มงานใหม่</DialogTitle>
            </DialogHeader>
            <GroupForm
              onSubmit={(group) => {
                createGroupMutation.mutate(group);
              }}
              onCancel={() => setShowCreateForm(false)}
              isLoading={createGroupMutation.isPending}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Groups Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.length === 0 ? (
          <div className="col-span-full">
            <Card className="glass-card rounded-2xl p-12 text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-muted/30 flex items-center justify-center mb-4">
                <Folder className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                ยังไม่มีกลุ่มงาน
              </h3>
              <p className="text-muted-foreground mb-4">
                สร้างกลุ่มงานแรกของคุณเพื่อเริ่มจัดระเบียบงาน
              </p>
              <Button 
                onClick={() => setShowCreateForm(true)}
                className="bg-primary hover-elevate"
              >
                <Plus className="h-4 w-4 mr-2" />
                สร้างกลุ่มแรก
              </Button>
            </Card>
          </div>
        ) : (
          groups.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              onEdit={() => setEditingGroup(group)}
              onDelete={() => deleteGroupMutation.mutate(group.id)}
            />
          ))
        )}
      </div>

      {/* Edit Group Dialog */}
      <Dialog open={!!editingGroup} onOpenChange={() => setEditingGroup(null)}>
        <DialogContent className="glass-card">
          <DialogHeader>
            <DialogTitle className="text-foreground">แก้ไขกลุ่มงาน</DialogTitle>
          </DialogHeader>
          {editingGroup && (
            <GroupForm
              initialData={{
                name: editingGroup.name,
                description: editingGroup.description ?? "",
                color: editingGroup.color,
              }}
              onSubmit={(updates) => {
                updateGroupMutation.mutate({ id: editingGroup.id, updates });
              }}
              onCancel={() => setEditingGroup(null)}
              isEditing
              isLoading={updateGroupMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface GroupCardProps {
  group: Group;
  onEdit: () => void;
  onDelete: () => void;
}

function GroupCard({ group, onEdit, onDelete }: GroupCardProps) {
  const colorOption = colorOptions.find(c => c.value === group.color);
  
  return (
    <Card className="glass-card hover-elevate transition-all duration-300 rounded-2xl" data-testid={`card-group-${group.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className={cn("w-3 h-3 rounded-full mt-1", colorOption?.className)} />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground leading-5" data-testid={`text-group-name-${group.id}`}>
                {group.name}
              </h3>
              {group.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2" data-testid={`text-group-description-${group.id}`}>
                  {group.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={onEdit}
              className="shrink-0 h-6 w-6 hover:bg-accent/50"
              data-testid={`button-edit-group-${group.id}`}
            >
              <Edit3 className="h-3 w-3" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onDelete}
              className="shrink-0 h-6 w-6 text-destructive hover:bg-destructive/20"
              data-testid={`button-delete-group-${group.id}`}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <Badge className={cn("text-xs", colorOption?.className)} data-testid={`badge-group-color-${group.id}`}>
            <Palette className="h-3 w-3 mr-1" />
            {colorOption?.label}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {new Date(group.createdAt).toLocaleDateString('th-TH')}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface GroupFormProps {
  initialData?: {
    name: string;
    description: string;
    color: string;
  };
  onSubmit: (group: InsertGroup) => void;
  onCancel: () => void;
  isEditing?: boolean;
  isLoading?: boolean;
}

function GroupForm({ initialData, onSubmit, onCancel, isEditing = false, isLoading = false }: GroupFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [color, setColor] = useState(initialData?.color || "blue");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const group: InsertGroup = {
      name: name.trim(),
      description: description.trim() || null,
      color,
    };

    onSubmit(group);
    
    if (!isEditing) {
      // Reset form for new groups
      setName("");
      setDescription("");
      setColor("blue");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-group">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-medium text-foreground">
          ชื่อกลุ่มงาน
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="เช่น หุ้นที่ต้องศึกษา, การปฏิบัติงาน"
          className="glass border-border/50 focus:border-primary/50"
          data-testid="input-group-name"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm font-medium text-foreground">
          คำอธิบาย
        </Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="อธิบายรายละเอียดของกลุ่มงานนี้..."
          className="glass border-border/50 focus:border-primary/50 resize-none"
          rows={3}
          data-testid="input-group-description"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="color" className="text-sm font-medium text-foreground">
          สีประจำกลุ่ม
        </Label>
        <Select value={color} onValueChange={setColor}>
          <SelectTrigger className="glass border-border/50" data-testid="select-group-color">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="glass-card">
            {colorOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <div className="flex items-center gap-2">
                  <div className={cn("w-3 h-3 rounded-full", option.className)} />
                  {option.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="hover-elevate"
          data-testid="button-cancel-group"
        >
          ยกเลิก
        </Button>
        <Button
          type="submit"
          className="bg-primary hover-elevate"
          data-testid="button-submit-group"
          disabled={!name.trim() || isLoading}
        >
          <Plus className="h-4 w-4 mr-2" />
          {isLoading ? "กำลังสร้าง..." : (isEditing ? "บันทึกการแก้ไข" : "สร้างกลุ่ม")}
        </Button>
      </div>
    </form>
  );
}