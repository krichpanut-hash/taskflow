import TaskCard from '../TaskCard';
import type { Task } from '@shared/schema';

export default function TaskCardExample() {
  const sampleTask: Task = {
    id: "1",
    title: "Design liquid glass interface",
    description: "Create a modern glass morphism design for the task manager with translucent elements and smooth animations",
    completed: false,
    category: "design",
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
        onToggleComplete={handleToggleComplete}
        onDelete={handleDelete}
      />
    </div>
  );
}