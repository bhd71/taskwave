import {int, mysqlTable, text, varchar} from "drizzle-orm/mysql-core";
import {relations} from "drizzle-orm";
import {usersToBoards} from "./userToBoards";

export const users = mysqlTable('users', {
    id: int('id').primaryKey().autoincrement(),
    name: text().notNull(),
    password: varchar('password', { length: 60 }).notNull(),
})

export const usersRelations = relations(users, ({ many }) => ({
    boards: many(usersToBoards),
}));