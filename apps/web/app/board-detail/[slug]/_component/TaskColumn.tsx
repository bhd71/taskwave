import { TaskStatus } from '@/app/lib/enums';
import { Task } from '@/app/lib/types';
import { TaskComponent } from './TaskComponent';
import { useDroppable } from '@dnd-kit/core';

interface TaskColumnProps {
  tasks: Task[];
  status: TaskStatus;
}

export const TaskColumn = ({ tasks, status }: TaskColumnProps) => {
  const { isOver, setNodeRef } = useDroppable({
    id: `${status}`,
  });
const style = {
    color: isOver ? 'green' : undefined,
    backgroundColor: isOver ? 'rgba(0, 128, 0, 0.1)' : undefined,
};
  return (
    <div ref={setNodeRef} className="flex flex-col gap-4 w-full h-[80vh]" style={style}>
      <h2 className="text-xl font-semibold mb-4">{status}</h2>
      {tasks.map((task) => (
        <TaskComponent key={task.id} task={task} />
      ))}
    </div>
  );
};
