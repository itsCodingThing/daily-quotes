import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
	categories: defineTable({
		name: v.string(),
		color: v.string(),
		gradient: v.string(),
		icon: v.string(),
		description: v.string(),
		tags: v.array(v.string()),
		quoteCount: v.number(),
	}).index("by_name", ["name"]),

	quotes: defineTable({
		content: v.string(),
		author: v.string(),
		category: v.string(),
		tags: v.array(v.string()),
		randomness: v.string(),
	})
		.index("by_category", ["category"])
		.index("by_randomness", ["randomness"])
		.index("by_category_randomness", ["category", "randomness"]),

	metadata: defineTable({
		totalQuotes: v.number(),
		totalCategories: v.number(),
		icons: v.array(v.string()),
		colors: v.array(v.string()),
	}),
});
