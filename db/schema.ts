import { integer, pgTable, varchar, timestamp, text } from "drizzle-orm/pg-core";

/** Users table for JWT auth (password and/or Google) */
export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  email: varchar({ length: 255 }).notNull().unique(),
  name: varchar({ length: 255 }).notNull(),
  password: varchar({ length: 255 }),
  googleId: varchar({ length: 255 }).unique(),
  locale: varchar({ length: 10 }).default("en"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const comments = pgTable("comments", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id").references(() => users.id).notNull(),
  page: varchar({ length: 32 }).notNull(),
  content: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
