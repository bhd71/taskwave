import { TaskPriority, TaskStatus } from "../../enums";

export interface CreateTaskDto {
    name: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    boardId: number;
    assignedUserId?: number;
}
