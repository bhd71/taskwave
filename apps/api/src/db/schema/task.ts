import { relations, sql } from 'drizzle-orm';
import { int, mysqlEnum, mysqlTable, text } from 'drizzle-orm/mysql-core';
import { boards } from './board';
import { users } from './user';
import { TaskStatus, TaskPriority } from 'src/shared/enums';

const taskStatusValues = Object.values(TaskStatus) as [TaskStatus, ...TaskStatus[]];
const taskPriorityValues = Object.values(TaskPriority) as [TaskPriority, ...TaskPriority[]];

export const task = mysqlTable('tasks', {
  id: int().primaryKey().autoincrement(),
  name: text().notNull(),
  description: text().notNull(),
  status: mysqlEnum('status', taskStatusValues).notNull().default(TaskStatus.TO_DO),
  priority: mysqlEnum('priority', taskPriorityValues).notNull().default(TaskPriority.MEDIUM),
  userId: int('user_id').default(sql`NULL`),
  boardId: int('board_id').notNull(),
});

export const taskRelations = relations(task, ({ one }) => ({
  board: one(boards, {
    fields: [task.boardId],
    references: [boards.id],
  }),
  user: one(users, {
    fields: [task.userId],
    references: [users.id],
  }),
}))
