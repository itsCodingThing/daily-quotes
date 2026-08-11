import { createServerFn } from "@tanstack/react-start";
import { sql } from "drizzle-orm";
import { db } from "@/db/db";
import { quotes } from "@/db/schema";

export const getRandomQuote = createServerFn({ method: "GET" }).handler(
	async () => {
		const rows = await db.select().from(quotes).orderBy(sql`RANDOM()`).limit(1);
		return rows[0];
	},
);

export const getAllQuotes = createServerFn({ method: "GET" }).handler(
	async () => {
		return db.select().from(quotes);
	},
);
