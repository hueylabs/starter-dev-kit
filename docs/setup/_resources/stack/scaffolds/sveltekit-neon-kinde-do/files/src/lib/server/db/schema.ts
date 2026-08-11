import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

/**
 * Example table — replace with product schema.
 * Enable RLS in Neon and add policies keyed on `app.user_id` session setting.
 */
export const examples = pgTable('examples', {
	id: uuid('id').defaultRandom().primaryKey(),
	userId: text('user_id').notNull(),
	title: text('title').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
