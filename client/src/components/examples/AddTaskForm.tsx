import AddTaskForm from '../AddTaskForm';
import type { InsertTask } from '@shared/schema';

export default function AddTaskFormExample() {
  const handleSubmit = (task: InsertTask) => {
    console.log('New task submitted:', task);
  };

  const handleCancel = () => {
    console.log('Form cancelled');
  };

  return (
    <div className="p-4 max-w-lg">
      <AddTaskForm 
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}