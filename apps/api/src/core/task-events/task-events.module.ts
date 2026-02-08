import { Module } from '@nestjs/common';
import { TaskEventsService } from './task-events.service';
import { TaskEventsGateway } from './task-events.gateway';
import { TaskModule } from '../task/task.module';

@Module({
  imports: [TaskModule],
  providers: [TaskEventsGateway, TaskEventsService],
})
export class TaskEventsModule {}
