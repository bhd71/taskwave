import { TaskPriority } from '@/app/lib/enums';
import { Task } from '@/app/lib/types';
import { useDraggable, useDroppable } from '@dnd-kit/core';

interface IProps {
  task: Task;
}

export const TaskComponent = ({ task }: IProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `task-${task.id}`,
  });
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;
  return (
    <div
      className="p-4 border rounded-md shadow-sm"
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
    >
      {task.name}
      {task.description && (
        <p className="text-sm text-muted-foreground mt-2">{task.description}</p>
      )}
      <div className="mt-2">
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${
            task.priority === TaskPriority.HIGH
              ? 'bg-green-100 text-green-700'
              : task.priority === TaskPriority.MEDIUM
                ? 'bg-blue-100 text-blue-700'
                : 'bg-muted text-muted-foreground'
          }`}
        >
          {task.priority}
        </span>
      </div>
    </div>
  );
};
