import { Task } from "./task.types";

export interface Board {
  id: number;
  name: string;
  description: string;
  tasks: Task[];
}
