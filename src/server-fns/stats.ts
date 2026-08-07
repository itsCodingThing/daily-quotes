import { api } from "@convex/_generated/api";
import { createServerFn } from "@tanstack/react-start";
import { convexClient } from "@/lib/convex";
import { authMiddleware } from "./auth";

export const stats = createServerFn({ method: "GET" })
	.middleware([authMiddleware])
	.handler(async () => {
		const quotes = await convexClient.query(api.stats.getQuoteStats);
		const categories = await convexClient.query(api.stats.getCategoryStats);

		return {
			quotes,
			categories,
		};
	});
