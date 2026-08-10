import { sql } from "drizzle-orm";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const quotes = sqliteTable("quotes", {
	num: text("num").primaryKey(),
	title: text("title").notNull(),
	content: text("content").notNull(),
	category: text("category"),
	tags: text("tags"),
	createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
});
