import { TaskStatus, TaskPriority } from '../enums';

export interface Task {
  id: number;
  name: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  userId?: number;
  boardId: number;
}
