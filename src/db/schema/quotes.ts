import { sql } from "drizzle-orm";
import { index, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { v4 as randomUUID } from "uuid";

export const quotes = sqliteTable(
	"quotes",
	{
		id: text("id").primaryKey().$defaultFn(randomUUID),
		num: text("num").notNull(),
		title: text("title").notNull(),
		content: text("content").notNull(),
		category: text("category").default(""),
		tags: text("tags").default(""),
		createdAt: text("created_at").notNull().default(sql`(CURRENT_TIMESTAMP)`),
	},
	(table) => [
		index("quotes_created_at_idx").on(table.createdAt),
		index("quotes_num_idx").on(table.num),
	],
);
