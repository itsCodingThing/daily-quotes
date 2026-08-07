import { api } from "@convex/_generated/api";
import { createServerFn } from "@tanstack/react-start";
import { convexClient } from "@/lib/convex";
import { authMiddleware } from "./auth";

export const getRandomQuote = createServerFn({ method: "GET" }).handler(
	async () => {
		return await convexClient.query(api.quotes.getRandomQuote);
	},
);

export const getAllQuotes = createServerFn({ method: "GET" })
	.middleware([authMiddleware])
	.handler(async () => {
		return await convexClient.query(api.quotes.getAllQuotes);
	});
