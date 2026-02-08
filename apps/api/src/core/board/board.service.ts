import { Inject, Injectable } from '@nestjs/common';
import { CreateBoardDto } from './dto/create-board.dto';
import { DRIZZLE_DB } from '../../db/drizzle/drizzle.provider';
import * as board_sc from '../../db/schema/board';
import * as users_to_board_sc from '../../db/schema/userToBoards';

import { MySql2Database } from 'drizzle-orm/mysql2';
import { UserTokenPayload } from 'src/shared/decorators/parse-user-token';
import { UsersService } from '../users/users.service';
import { eq } from 'drizzle-orm/sql/expressions/conditions';
import { users } from 'src/db/schema/user';

@Injectable()
export class BoardService {
  constructor(
    @Inject(DRIZZLE_DB)
    private board_db: MySql2Database<typeof board_sc>,
    @Inject(DRIZZLE_DB)
    private users_to_board_db: MySql2Database<typeof users_to_board_sc>,
    private readonly usersService: UsersService,
  ) {}

  async createBoard(boardDto: CreateBoardDto, userData: UserTokenPayload) {
    try {
      const user = await this.usersService.getUserBy(
        eq(users.name, userData.username),
      );

      if (!user) {
        throw new Error('User not found');
      }

      return await this.board_db.transaction(async (tx) => {
        const [boardRow] = await tx
          .insert(board_sc.boards)
          .values({
            name: boardDto.name,
            description: boardDto.description,
          })
          .$returningId();

        await tx.insert(users_to_board_sc.usersToBoards).values({
          userId: user.id,
          boardId: boardRow.id,
        });

        return {
          id: boardRow.id,
          ...boardDto
        };
      });
    } catch (error) {
      throw new Error('Failed to create board: ' + (error as Error).message);
    }
  }
}
