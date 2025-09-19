import TaskList from '../TaskList';
import type { Task, InsertTask, Group } from '@shared/schema';

export default function TaskListExample() {
  // TODO: remove mock functionality
  const sampleGroups: Group[] = [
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
  ];

  const sampleTasks: Task[] = [
    {
      id: "1",
      title: "Design liquid glass interface",
      description: "Create a modern glass morphism design for the task manager",
      completed: true,
      groupId: "group-1",
      priority: "high",
      dueDate: new Date(),
      createdAt: new Date(),
    },
    {
      id: "2", 
      title: "Implement task filtering",
      description: "Add filters for all, active, and completed tasks",
      completed: false,
      groupId: "group-1",
      priority: "medium",
      dueDate: new Date(Date.now() + 86400000),
      createdAt: new Date(Date.now() - 3600000),
    },
    {
      id: "3",
      title: "Add animations and transitions",
      description: "Enhance user experience with smooth animations",
      completed: false,
      groupId: "group-2", 
      priority: "low",
      dueDate: new Date(Date.now() + 172800000),
      createdAt: new Date(Date.now() - 7200000),
    },
  ];

  const handleToggleComplete = (id: string) => {
    console.log('Toggle complete for task:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete task:', id);
  };

  const handleAddTask = (task: InsertTask) => {
    console.log('Add new task:', task);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <TaskList
        tasks={sampleTasks}
        groups={sampleGroups}
        onToggleComplete={handleToggleComplete}
        onDelete={handleDelete}
        onAddTask={handleAddTask}
      />
    </div>
  );
}