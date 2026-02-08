import { integer, pgTable, varchar, timestamp } from "drizzle-orm/pg-core";

/** Users table for JWT auth */
export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  email: varchar({ length: 255 }).notNull().unique(),
  name: varchar({ length: 255 }).notNull(),
  password: varchar({ length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
});
