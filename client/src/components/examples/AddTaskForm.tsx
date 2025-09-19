import AddTaskForm from '../AddTaskForm';
import type { InsertTask, Group } from '@shared/schema';

export default function AddTaskFormExample() {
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

  const handleSubmit = (task: InsertTask) => {
    console.log('New task submitted:', task);
  };

  const handleCancel = () => {
    console.log('Form cancelled');
  };

  return (
    <div className="p-4 max-w-lg">
      <AddTaskForm 
        groups={sampleGroups}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}