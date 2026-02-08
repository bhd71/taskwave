import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BoardService } from './board.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { ParseUserToken, UserTokenPayload } from 'src/shared/decorators/parse-user-token';

@UseGuards(JwtAuthGuard)
@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Post()
  createBoard(@ParseUserToken() userData: UserTokenPayload, @Body() boardDto: CreateBoardDto) {
    return this.boardService.createBoard(boardDto, userData);
  }
}

