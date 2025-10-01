import { pgTable, serial, varchar, text, integer, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { teams } from './teams';
import { users } from './users';

export const taskStatusEnum = pgEnum('task_status', ['pending', 'in_progress', 'done']);

export const tasks = pgTable('tasks', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  assignedToUserId: integer('assigned_to_user_id').references(() => users.id),
  teamId: integer('team_id').references(() => teams.id).notNull(),
  status: taskStatusEnum('status').notNull().default('pending'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});