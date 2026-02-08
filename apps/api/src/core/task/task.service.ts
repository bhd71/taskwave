import { Inject, Injectable } from '@nestjs/common';
import { MySql2Database } from 'drizzle-orm/mysql2';
import { DRIZZLE_DB } from 'src/db/drizzle/drizzle.provider';
import * as task_sc from 'src/db/schema/task';
import { CreateTaskDto } from './dto/create-task.dto';
import { eq } from 'drizzle-orm';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @Inject(DRIZZLE_DB) private task_db: MySql2Database<typeof task_sc>,
  ) {}

  async createTask(createTaskDto: CreateTaskDto) {
    try {
      const taskId = await this.task_db
        .insert(task_sc.task)
        .values({
          name: createTaskDto.name,
          description: createTaskDto.description,
          boardId: createTaskDto.boardId,
          priority: createTaskDto.priority,
          status: createTaskDto.status,
          userId: createTaskDto.assignedUserId || null,
        })
        .$returningId();

      return taskId;
    } catch (error) {
      throw new Error('Failed to create task: ' + (error as Error).message);
    }
  }

  async updateTask(data: UpdateTaskDto) {
    const taskId = data.id;
    delete data.id;
    try {
      await this.task_db
        .update(task_sc.task)
        .set({
          ...data,
        })
        .where(eq(task_sc.task.id, taskId));

      const updatedTask = await this.task_db
        .select()
        .from(task_sc.task)
        .where(eq(task_sc.task.id, taskId))
        .limit(1);

      return updatedTask[0];
    } catch (error) {
      throw new Error('Failed to update task: ' + (error as Error).message);
    }
  }

  async getTasksByBoard(boardId: number) {
    try {
      const tasks = await this.task_db
        .select()
        .from(task_sc.task)
        .where(eq(task_sc.task.boardId, boardId));
      return tasks;
    } catch (error) {
      throw new Error('Failed to retrieve tasks: ' + (error as Error).message);
    }
  }
}
