import { WebSocketGateway, SubscribeMessage, MessageBody, WebSocketServer, ConnectedSocket } from '@nestjs/websockets';
import { TaskEventsService } from './task-events.service';
import { UpdateTaskDto } from '../task/dto/update-task.dto';
import { Public } from 'src/shared/decorators/public.decorator';
import { Server, Socket } from 'socket.io';

@Public()
@WebSocketGateway({ cors: { origin: '*' } })
export class TaskEventsGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly taskEventsService: TaskEventsService) {}


  @SubscribeMessage('joinBoard')
  handleJoinBoard(
    @ConnectedSocket() client: Socket,
    @MessageBody() boardId: number,
  ) {
    const room = `board-${boardId}`;
    client.join(room);
    console.log(`Client ${client.id} joined ${room}`);
    return { success: true, room };
  }

  @SubscribeMessage('leaveBoard')
  handleLeaveBoard(
    @ConnectedSocket() client: Socket,
    @MessageBody() boardId: number,
  ) {
    const room = `board-${boardId}`;
    client.leave(room);
    console.log(`Client ${client.id} left ${room}`);
    return { success: true };
  }

  @SubscribeMessage('updateTaskEvent')
  async update(@MessageBody() updateTaskEventDto: UpdateTaskDto) {
    const result = await this.taskEventsService.update(updateTaskEventDto.id, updateTaskEventDto);
    
    // Broadcast to all clients in the board room
    if (result?.boardId) {
      this.server.to(`board-${result.boardId}`).emit('updateTaskEvent', result);
    }
    
    return result;
  }

  @SubscribeMessage('removeTaskEvent')
  remove(@MessageBody() id: number) {
    return this.taskEventsService.remove(id);
  }
}
