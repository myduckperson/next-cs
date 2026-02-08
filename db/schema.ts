import { integer, pgTable, varchar, timestamp, boolean, text } from "drizzle-orm/pg-core";
import { relations } from 'drizzle-orm';

export const users = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    phone: varchar({length: 255}),
    name: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).notNull(),
    password: varchar({length: 255}),
    //coments
    //likes
});



// rename all to snake case in dbs

export const types = pgTable("types", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({length: 255})
})

export const typesRelations = relations(types, ({ many }) => ({
	pages: many(pages),
}));

export const callRequests = pgTable("callRequests",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    phone: varchar({length: 255}).references(() => users.phone),
    time: timestamp('time').defaultNow(),
    registered: boolean().notNull(),
    pageId: integer().references(() => pages.id)
    //pages
})
export const callRequestsRelations = relations(callRequests, ({ one }) => ({
	client: one(users, {
		fields: [callRequests.phone],
		references: [users.phone],
	}),
    page: one(pages, {
		fields: [callRequests.pageId],
		references: [pages.id],
    })
}));

export const pages = pgTable("pages",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({length: 255}).notNull(),
    markdown: text(),
    //pages
    type: integer()
    //comments
})


export const pagesRelations = relations(pages, ({ one, many }) => ({
	type: one(types, {
		fields: [pages.type],
		references: [users.phone],
	}),
    page: one(pages, {
		fields: [callRequests.pageId],
		references: [pages.id],
    })
}));

export const likes = pgTable("likes",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    //user
    //page
})

export const comments = pgTable("comments",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    //user
    text: text(),
    //page
})
