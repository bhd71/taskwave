import { int, mysqlTable, text } from 'drizzle-orm/mysql-core';
import { relations } from 'drizzle-orm';
import { usersToBoards } from './userToBoards';

export const boards = mysqlTable('boards', {
  id: int().primaryKey().autoincrement(),
  name: text().notNull(),
  description: text().notNull(),
});

export const boardsRelations = relations(boards, ({ many }) => ({
  users: many(usersToBoards),
}));
