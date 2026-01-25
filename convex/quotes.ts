import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getRandomIntInclusive } from "../lib/utils";

// Legacy function - kept for compatibility
export const fetchQuote = query({
  args: {},
	handler: async (ctx) => {
		return await ctx.db.query("quotes").first();
	},
});

// Get all quotes
export const getAllQuotes = query({
  args: {},
	handler: async (ctx) => {
		return await ctx.db.query("quotes").collect();
	},
});

// Get quote by ID
export const getQuoteById = query({
	args: { id: v.id("quotes") },
	handler: async (ctx, args) => {
		return await ctx.db.get(args.id);
	},
});

// Get quotes by category
export const getQuotesByCategory = query({
	args: { category: v.string() },
	handler: async (ctx, args) => {
		return await ctx.db
			.query("quotes")
			.withIndex("by_category", (q) => q.eq("category", args.category))
			.collect();
	},
});

// Search quotes by content or author
export const searchQuotes = query({
	args: { query: v.string() },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		const searchTerm = args.query.toLowerCase();

		return quotes.filter(
			(quote) =>
				quote.content.toLowerCase().includes(searchTerm) ||
				quote.author.toLowerCase().includes(searchTerm),
		);
	},
});

// Get random quote by category
export const getRandomQuoteByCategory = query({
	args: { category: v.string() },
	handler: async (ctx, args) => {
		const { category } = args;

		// only one meta avaiable in the database
		const metadata = await ctx.db.query("metadata").first();
		if (category.length === 0 || !metadata) {
			return null;
		}

		const { totalQuotes = 10 } = metadata;
		const randomness = getRandomIntInclusive(1, totalQuotes);

		const quote = await ctx.db
			.query("quotes")
			.withIndex("by_category_randomness", (q) =>
				q.eq("category", category).eq("randomness", randomness.toString()),
			)
			.first();

		return quote;
	},
});

// Get random quote
export const getRandomQuote = query({
	args: { randomness: v.number() },
	handler: async (ctx, args) => {
		const quote = await ctx.db
			.query("quotes")
			.withIndex("by_randomness", (q) =>
				q.eq("randomness", args.randomness.toString()),
			)
			.first();

		return quote;
	},
});

// Get quotes by tag
export const getQuotesByTag = query({
	args: { tag: v.string() },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		return quotes.filter((quote) => quote.tags?.includes(args.tag));
	},
});

// Get quotes by multiple tags
export const getQuotesByTags = query({
	args: { tags: v.array(v.string()) },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		return quotes.filter((quote) =>
			args.tags.some((tag) => quote.tags?.includes(tag)),
		);
	},
});

// Get quotes by category and tags
export const getQuotesByCategoryAndTags = query({
	args: {
		category: v.string(),
		tags: v.array(v.string()),
	},
	handler: async (ctx, args) => {
		const quotes = await ctx.db
			.query("quotes")
			.withIndex("by_category", (q) =>
				q.eq("category", args.category as string),
			)
			.collect();

		if (args.tags.length === 0) {
			return quotes;
		}

		return quotes.filter((quote) =>
			args.tags.some((tag) => quote.tags?.includes(tag)),
		);
	},
});

// Create new quote
export const createQuote = mutation({
	args: {
		content: v.string(),
		author: v.string(),
		category: v.string(),
		tags: v.optional(v.array(v.string())),
	},
	handler: async (ctx, args) => {
		const metadata = await ctx.db.query("metadata").first();
		if (!metadata) {
			throw new Error(`Metadata does not exist`);
		}

		const category = await ctx.db
			.query("categories")
			.withIndex("by_name", (q) => q.eq("name", args.category))
			.first();
		if (!category) {
			throw new Error(`Category "${args.category}" does not exist`);
		}

		const totalQuotes = metadata.totalQuotes + 1;

		const quoteId = await ctx.db.insert("quotes", {
			...args,
			randomness: totalQuotes.toString(),
		});
		await ctx.db.patch("metadata", metadata._id, {
			totalQuotes: totalQuotes,
		});
		await ctx.db.patch("categories", category._id, {
			quoteCount: category.quoteCount + 1,
		});

		return quoteId;
	},
});

// Update quote
export const updateQuote = mutation({
	args: {
		id: v.id("quotes"),
		content: v.optional(v.string()),
		author: v.optional(v.string()),
		category: v.optional(v.string()),
		tags: v.optional(v.array(v.string())),
	},
	handler: async (ctx, args) => {
		const { id, ...updates } = args;
		const existingQuote = await ctx.db.get(id);

		if (!existingQuote) {
			throw new Error("Quote not found");
		}

		// Validate new category if provided
		if (updates.category) {
			const category = await ctx.db
				.query("categories")
				.withIndex("by_name", (q) => q.eq("name", updates.category as string))
				.first();

			if (!category) {
				throw new Error(`Category "${updates.category}" does not exist`);
			}
		}

		// If category is changing, update counts
		if (updates.category && updates.category !== existingQuote.category) {
			// Decrement old category count
			const oldCategory = await ctx.db
				.query("categories")
				.withIndex("by_name", (q) => q.eq("name", existingQuote.category))
				.first();

			if (oldCategory) {
				await ctx.db.patch(oldCategory._id, {
					quoteCount: Math.max(0, oldCategory.quoteCount - 1),
				});
			}

			// Increment new category count
			const newCategory = await ctx.db
				.query("categories")
				.withIndex("by_name", (q) => q.eq("name", updates.category as string))
				.first();

			if (newCategory) {
				await ctx.db.patch(newCategory._id, {
					quoteCount: newCategory.quoteCount + 1,
				});
			}
		}

		return await ctx.db.patch(id, {
			...updates,
			updatedAt: Date.now(),
		});
	},
});

// Delete quote
export const deleteQuote = mutation({
	args: { id: v.id("quotes") },
	handler: async (ctx, args) => {
		const quote = await ctx.db.get(args.id);

		if (!quote) {
			throw new Error("Quote not found");
		}

		// Update category quote count
		const category = await ctx.db
			.query("categories")
			.withIndex("by_name", (q) => q.eq("name", quote.category))
			.first();

		if (category) {
			await ctx.db.patch(category._id, {
				quoteCount: Math.max(0, category.quoteCount - 1),
			});
		}

		await ctx.db.delete(args.id);
		return quote;
	},
});

// Bulk create quotes
export const bulkCreateQuotes = mutation({
	args: {
		quotes: v.array(
			v.object({
				content: v.string(),
				author: v.string(),
				category: v.string(),
				tags: v.optional(v.array(v.string())),
			}),
		),
	},
	handler: async (ctx, args) => {
		const now = Date.now();
		const results = [];

		for (const quoteData of args.quotes) {
			// Validate category exists
			const category = await ctx.db
				.query("categories")
				.withIndex("by_name", (q) => q.eq("name", quoteData.category))
				.first();

			if (!category) {
				throw new Error(`Category "${quoteData.category}" does not exist`);
			}

			const quoteId = await ctx.db.insert("quotes", {
				...quoteData,
				createdAt: now,
				updatedAt: now,
			});

			results.push(quoteId);
		}

		// Update all category counts
		const categoryCounts = args.quotes.reduce(
			(acc, quote) => {
				acc[quote.category] = (acc[quote.category] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		for (const [categoryName, count] of Object.entries(categoryCounts)) {
			const category = await ctx.db
				.query("categories")
				.withIndex("by_name", (q) => q.eq("name", categoryName))
				.first();

			if (category) {
				const quotes = await ctx.db
					.query("quotes")
					.withIndex("by_category", (q) => q.eq("category", categoryName))
					.collect();

				await ctx.db.patch(category._id, { quoteCount: quotes.length });
			}
		}

		return results;
	},
});

// Bulk delete quotes
export const bulkDeleteQuotes = mutation({
	args: { ids: v.array(v.id("quotes")) },
	handler: async (ctx, args) => {
		const deletedQuotes = [];

		for (const id of args.ids) {
			const quote = await ctx.db.get(id);
			if (quote) {
				// Update category quote count
				const category = await ctx.db
					.query("categories")
					.withIndex("by_name", (q) => q.eq("name", quote.category))
					.first();

				if (category) {
					await ctx.db.patch(category._id, {
						quoteCount: Math.max(0, category.quoteCount - 1),
					});
				}

				await ctx.db.delete(id);
				deletedQuotes.push(quote);
			}
		}

		return deletedQuotes;
	},
});
