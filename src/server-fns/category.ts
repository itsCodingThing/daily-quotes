import { api } from "@convex/_generated/api";
import { createServerFn } from "@tanstack/react-start";
import { convexClient } from "@/lib/convex";
import { authMiddleware } from "./auth";

export const getAllCategories = createServerFn({ method: "GET" }).handler(
	async () => {
		return await convexClient.query(api.categories.getAllCategories);
	},
);

export const createCategory = createServerFn({ method: "POST" })
	.middleware([authMiddleware])
	.validator((data) => {
		if (data instanceof FormData) {
			const formData = Object.fromEntries(data.entries()) as Record<
				string,
				string
			>;

			const tags = (formData.tags || "")
				.split(",")
				.map((tag) => tag.trim())
				.filter(Boolean);

			return {
				name: formData.name,
				color: formData.color,
				gradient: formData.gradient || formData.color,
				icon: formData.icon,
				description: formData.description,
				tags,
			};
		}

		throw new Error("expected FormData");
	})
	.handler(async ({ data }) => {
		return await convexClient.mutation(api.categories.createCategory, data);
	});
