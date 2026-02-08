import { Injectable } from '@nestjs/common';
import { TaskService } from '../task/task.service';
import { UpdateTaskDto } from '../task/dto/update-task.dto';

@Injectable()
export class TaskEventsService {
  constructor(
    private readonly taskService: TaskService,
  ) {}
  async update(id: number, updateTaskEventDto: UpdateTaskDto) {
    console.log('TaskEventsService update called with id:', id, 'and dto:', updateTaskEventDto);
    const result = await this.taskService.updateTask(updateTaskEventDto);
    return result
  }

  remove(id: number) {
    return `This action removes a #${id} taskEvent`;
  }
}
