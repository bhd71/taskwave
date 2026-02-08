import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { AssignUserOnBoardDto, CreateUserDto } from './dto';
import { eq } from 'drizzle-orm/sql/expressions/conditions';
import { users } from 'src/db/schema';
import { Public } from 'src/shared/decorators/public.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}


  @Get('/:id')
  getUser(@Param('id') id: string) {
    return this.usersService.getUserBy(eq(users.id, Number(id)));
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  @Public()
  @Post('/:userId')
  assignUserToBoard(@Param('userId') userId: string, @Body() body: AssignUserOnBoardDto) {
    return this.usersService.assignUserToBoard(userId, body);
  }

}
