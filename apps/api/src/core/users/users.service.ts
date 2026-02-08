import { HttpException, Inject, Injectable } from '@nestjs/common';
import { DRIZZLE_DB } from '../../db/drizzle/drizzle.provider';
import * as user_sc from '../../db/schema/user';
import * as board_sc from '../../db/schema/board';
import * as user_to_board_sc from '../../db/schema/userToBoards';
import { MySql2Database } from 'drizzle-orm/mysql2';
import { AssignUserOnBoardDto, CreateUserDto } from './dto';
import { eq, SQL } from 'drizzle-orm';


@Injectable()
export class UsersService {
  constructor(
    @Inject(DRIZZLE_DB)
    private user_db: MySql2Database<typeof user_sc>,
    @Inject(DRIZZLE_DB)
    private board_db: MySql2Database<typeof board_sc>,
    @Inject(DRIZZLE_DB)
    private user_to_board_db: MySql2Database<typeof user_to_board_sc>,
  ) {}

  getUserBy(where: SQL | undefined) {
    return this.user_db.query.users.findFirst({
        where,
        with: {
            boards: {
                with: {
                    board: true
                }
            }
        }
    })
  }



  createUser(createUser: CreateUserDto) {
    return this.user_db
      .insert(user_sc.users)
      .values({ ...createUser })
      .$returningId();
  }

  async assignUserToBoard(userId: string, body: AssignUserOnBoardDto) {
    const [board] = await this.board_db.select().from(board_sc.boards).where(eq(board_sc.boards.id, parseInt(body.boardId)));
    const [user] = await this.user_db.select().from(user_sc.users).where(eq(user_sc.users.id, parseInt(userId)));
    if (!board) {
      throw new HttpException('Board not found', 404);
    }
    if (!user) {
      throw new HttpException('User not found', 404);
    }
    

    return this.user_to_board_db.insert(user_to_board_sc.usersToBoards).values({
      userId: parseInt(userId),
      boardId: parseInt(body.boardId),
    }).$returningId();
  }
}
