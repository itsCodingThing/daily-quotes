import { api } from "@convex/_generated/api";
import { createServerFn } from "@tanstack/react-start";
import { convexClient } from "@/lib/convex";

export const getAllCategories = createServerFn({ method: "GET" }).handler(
	async () => {
		return await convexClient.query(api.categories.getAllCategories);
	},
);
