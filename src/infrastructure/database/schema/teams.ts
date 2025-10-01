import { pgTable, serial, varchar, integer, timestamp } from 'drizzle-orm/pg-core';
import { organizations } from './organizations';

export const teams = pgTable('teams', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  organizationId: integer('organization_id').references(() => organizations.id).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});