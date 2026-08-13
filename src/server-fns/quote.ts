import { createServerFn } from "@tanstack/react-start";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db/db";
import { quotes } from "@/db/schema/quotes";
import { ensureSession } from "./auth";

export const getRandomQuote = createServerFn({ method: "GET" }).handler(
	async () => {
		const rows = await db.select().from(quotes).orderBy(sql`RANDOM()`).limit(1);
		return rows[0];
	},
);

export const getAllQuotes = createServerFn({ method: "GET" })
	.middleware([ensureSession])
	.handler(async () => {
		return db.select().from(quotes);
	});

export const getQuoteById = createServerFn({ method: "GET" })
	.middleware([ensureSession])
	.validator((id: string) => id)
	.handler(async ({ data }) => {
		const rows = await db
			.select()
			.from(quotes)
			.where(eq(quotes.id, data))
			.limit(1);
		return rows[0];
	});

const UpdateQuoteSchema = z.object({
	id: z.string().min(1),
	title: z.string().min(1),
	content: z.string().min(1),
	tags: z.string().optional(),
});

export const updateQuote = createServerFn({ method: "POST" })
	.middleware([ensureSession])
	.validator((input) => UpdateQuoteSchema.parse(input))
	.handler(async ({ data }) => {
		await db
			.update(quotes)
			.set({
				title: data.title,
				content: data.content,
				tags: data.tags ?? "",
			})
			.where(eq(quotes.id, data.id));
		return { success: true };
	});

export const deleteQuote = createServerFn({ method: "POST" })
	.middleware([ensureSession])
	.validator((id: string) => id)
	.handler(async ({ data }) => {
		await db.delete(quotes).where(eq(quotes.id, data));
		return { success: true };
	});
