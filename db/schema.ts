import { integer, pgTable, varchar, timestamp } from "drizzle-orm/pg-core";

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
