import {int, mysqlTable, primaryKey} from "drizzle-orm/mysql-core";
import { users } from "./user";
import {boards} from "./board";
import {relations} from "drizzle-orm";


export const usersToBoards = mysqlTable(
    'users_to_boards',
    {
        userId: int('user_id')
            .notNull()
            .references(() => users.id),
        boardId: int('board_id')
            .notNull()
            .references(() => boards.id),
    },
    (t) => [primaryKey({ columns: [t.userId, t.boardId] })],
);

export const usersToBoardsRelations = relations(usersToBoards, ({ one }) => ({
    user: one(users, {
        fields: [usersToBoards.userId],
        references: [users.id],
    }),
    board: one(boards, {
        fields: [usersToBoards.boardId],
        references: [boards.id],
    }),
}));