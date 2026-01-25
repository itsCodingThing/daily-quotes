import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all categories
export const getAllCategories = query({
	args: {},
	handler: async (ctx) => {
		return await ctx.db.query("categories").collect();
	},
});

// Get category by name
export const getCategoryByName = query({
	args: { name: v.string() },
	handler: async (ctx, args) => {
		return await ctx.db
			.query("categories")
			.withIndex("by_name", (q) => q.eq("name", args.name))
			.first();
	},
});

// Get category by ID
export const getCategoryById = query({
	args: { id: v.id("categories") },
	handler: async (ctx, args) => {
		return await ctx.db.get(args.id);
	},
});

// Create new category
export const createCategory = mutation({
	args: {
		name: v.string(),
		color: v.string(),
		gradient: v.string(),
		icon: v.string(),
		description: v.optional(v.string()),
		tags: v.optional(v.array(v.string())),
	},
	handler: async (ctx, args) => {
		// Check if category name already exists
		const existing = await ctx.db
			.query("categories")
			.withIndex("by_name", (q) => q.eq("name", args.name))
			.first();

		if (existing) {
			throw new Error(`Category "${args.name}" already exists`);
		}

		return await ctx.db.insert("categories", {
			...args,
			description: args.description ?? "",
			tags: args.tags ?? [],
			quoteCount: 0,
		});
	},
});

// Update category
export const updateCategory = mutation({
	args: {
		id: v.id("categories"),
		name: v.optional(v.string()),
		color: v.optional(v.string()),
		gradient: v.optional(v.string()),
		icon: v.optional(v.string()),
		description: v.optional(v.string()),
		tags: v.optional(v.array(v.string())),
	},
	handler: async (ctx, args) => {
		const { id, ...updates } = args;

		// If name is being updated, check for duplicates
		if (updates.name) {
			const existing = await ctx.db
				.query("categories")
				.withIndex("by_name", (q) => q.eq("name", updates.name as string))
				.first();

			if (existing && existing._id !== id) {
				throw new Error(`Category "${updates.name}" already exists`);
			}
		}

		return await ctx.db.patch(id, updates);
	},
});

// Delete category
export const deleteCategory = mutation({
	args: { id: v.id("categories") },
	handler: async (ctx, args) => {
		const category = await ctx.db.get(args.id);
		if (!category) {
			throw new Error("Category not found");
		}

		if (category.quoteCount > 0) {
			throw new Error("Cannot delete category with existing quotes");
		}

		await ctx.db.delete(args.id);
		return category;
	},
});

// Get categories with quote counts
export const getCategoriesWithStats = query({
  args: {},
	handler: async (ctx) => {
		const categories = await ctx.db.query("categories").collect();
		const quotes = await ctx.db.query("quotes").collect();

		return categories.map((category) => ({
			...category,
			actualQuoteCount: quotes.filter(
				(quote) => quote.category === category.name,
			).length,
		}));
	},
});

// Update category quote count
export const updateCategoryQuoteCount = mutation({
	args: { categoryName: v.string() },
	handler: async (ctx, args) => {
		const quotes = await ctx.db
			.query("quotes")
			.withIndex("by_category", (q) => q.eq("category", args.categoryName))
			.collect();

		const category = await ctx.db
			.query("categories")
			.withIndex("by_name", (q) => q.eq("name", args.categoryName))
			.first();

		if (category) {
			await ctx.db.patch(category._id, { quoteCount: quotes.length });
		}
	},
});
