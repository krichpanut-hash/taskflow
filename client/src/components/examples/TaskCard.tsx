import TaskCard from '../TaskCard';
import type { Task, Group } from '@shared/schema';

export default function TaskCardExample() {
  const sampleGroup: Group = {
    id: "group-1",
    name: "การปฏิบัติงาน",
    description: "งานที่ต้องทำในที่ทำงาน",
    color: "blue",
    createdAt: new Date(),
  };

  const sampleTask: Task = {
    id: "1",
    title: "Design liquid glass interface",
    description: "Create a modern glass morphism design for the task manager with translucent elements and smooth animations",
    completed: false,
    groupId: "group-1",
    priority: "high",
    dueDate: new Date(Date.now() + 86400000), // tomorrow
    createdAt: new Date(),
  };

  const handleToggleComplete = (id: string) => {
    console.log('Toggle complete for task:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete task:', id);
  };

  return (
    <div className="p-4 max-w-md">
      <TaskCard 
        task={sampleTask}
        group={sampleGroup}
        onToggleComplete={handleToggleComplete}
        onDelete={handleDelete}
      />
    </div>
  );
}