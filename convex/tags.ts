import { v } from "convex/values";
import { query } from "./_generated/server";

// Get all quote tags
export const getAllQuoteTags = query({
  args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();
		const allTags = quotes.flatMap((quote) => quote.tags || []);
		return [...new Set(allTags)];
	},
});

// Get all category tags
export const getAllCategoryTags = query({
  args: {},
	handler: async (ctx) => {
		const categories = await ctx.db.query("categories").collect();
		const allTags = categories.flatMap((category) => category.tags || []);
		return [...new Set(allTags)];
	},
});

// Get all tags (both quote and category tags)
export const getAllTags = query({
  args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		const quoteTags = quotes.flatMap((quote) => quote.tags || []);
		const categoryTags = categories.flatMap((category) => category.tags || []);

		return [...new Set([...quoteTags, ...categoryTags])];
	},
});

// Get tags by category (combining category + quote tags)
export const getTagsByCategory = query({
	args: { categoryName: v.string() },
	handler: async (ctx, args) => {
		const category = await ctx.db
			.query("categories")
			.withIndex("by_name", (q) => q.eq("name", args.categoryName))
			.first();

		const quotes = await ctx.db
			.query("quotes")
			.withIndex("by_category", (q) => q.eq("category", args.categoryName))
			.collect();

		const categoryTags = category?.tags || [];
		const quoteTags = quotes.flatMap((quote) => quote.tags || []);

		return {
			categoryTags,
			quoteTags: [...new Set(quoteTags)],
			allTags: [...new Set([...categoryTags, ...quoteTags])],
		};
	},
});

// Get popular quote tags with counts
export const getPopularQuoteTags = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		const tagCounts = quotes.reduce(
			(acc, quote) => {
				quote.tags?.forEach((tag) => {
					acc[tag] = (acc[tag] || 0) + 1;
				});
				return acc;
			},
			{} as Record<string, number>,
		);

		return Object.entries(tagCounts)
			.sort(([, a], [, b]) => b - a)
			.slice(0, args.limit || 20)
			.map(([tag, count]) => ({ tag, count }));
	},
});

// Get popular category tags with counts
export const getPopularCategoryTags = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const categories = await ctx.db.query("categories").collect();
		const tagCounts = categories.reduce(
			(acc, category) => {
				category.tags?.forEach((tag) => {
					acc[tag] = (acc[tag] || 0) + 1;
				});
				return acc;
			},
			{} as Record<string, number>,
		);

		return Object.entries(tagCounts)
			.sort(([, a], [, b]) => b - a)
			.slice(0, args.limit || 20)
			.map(([tag, count]) => ({ tag, count }));
	},
});

// Get popular combined tags with counts
export const getPopularTags = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		// Count quote tags
		const quoteTagCounts = quotes.reduce(
			(acc, quote) => {
				quote.tags?.forEach((tag) => {
					acc[tag] = (acc[tag] || 0) + 1;
				});
				return acc;
			},
			{} as Record<string, number>,
		);

		// Count category tags
		const categoryTagCounts = categories.reduce(
			(acc, cat) => {
				cat.tags?.forEach((tag) => {
					acc[tag] = (acc[tag] || 0) + 1;
				});
				return acc;
			},
			{} as Record<string, number>,
		);

		// Combine counts
		const combinedCounts = Object.entries({
			...quoteTagCounts,
			...categoryTagCounts,
		}).reduce(
			(acc, [tag, count]) => {
				acc[tag] = (acc[tag] || 0) + count;
				return acc;
			},
			{} as Record<string, number>,
		);

		return Object.entries(combinedCounts)
			.sort(([, a], [, b]) => b - a)
			.slice(0, args.limit || 20)
			.map(([tag, count]) => ({
				tag,
				count,
				inQuotes: quoteTagCounts[tag] || 0,
				inCategories: categoryTagCounts[tag] || 0,
			}));
	},
});

// Get tag statistics across both levels
export const getTagStatistics = query({
  args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		// Count quote tags
		const quoteTagCounts = quotes.reduce(
			(acc, quote) => {
				quote.tags?.forEach((tag) => {
					acc[tag] = (acc[tag] || 0) + 1;
				});
				return acc;
			},
			{} as Record<string, number>,
		);

		// Count category tags
		const categoryTagCounts = categories.reduce(
			(acc, cat) => {
				cat.tags?.forEach((tag) => {
					acc[tag] = (acc[tag] || 0) + 1;
				});
				return acc;
			},
			{} as Record<string, number>,
		);

		// Combined statistics
		const allTags = [
			...new Set([
				...Object.keys(quoteTagCounts),
				...Object.keys(categoryTagCounts),
			]),
		];

		return {
			totalQuoteTags: Object.keys(quoteTagCounts).length,
			totalCategoryTags: Object.keys(categoryTagCounts).length,
			totalUniqueTags: allTags.length,
			quoteTagCounts,
			categoryTagCounts,
			combinedCounts: allTags.reduce(
				(acc, tag) => {
					acc[tag] = (quoteTagCounts[tag] || 0) + (categoryTagCounts[tag] || 0);
					return acc;
				},
				{} as Record<string, number>,
			),
		};
	},
});

// Search quotes by tags (category tags + quote tags)
export const searchQuotesByTags = query({
	args: { tags: v.array(v.string()) },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		return quotes.filter((quote) => {
			// Check quote tags
			const quoteTagMatch = args.tags.some((tag) => quote.tags?.includes(tag));

			// Check category tags
			const category = categories.find((cat) => cat.name === quote.category);
			const categoryTagMatch = args.tags.some((tag) =>
				category?.tags?.includes(tag),
			);

			return quoteTagMatch || categoryTagMatch;
		});
	},
});

// Get related tags (tags that often appear together)
export const getRelatedTags = query({
	args: { tag: v.string() },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		// Find quotes with this tag
		const quotesWithTag = quotes.filter((quote) =>
			quote.tags?.includes(args.tag),
		);

		const categoriesWithTag = categories.filter((category) =>
			category.tags?.includes(args.tag),
		);

		// Get co-occurring tags from quotes
		const coQuoteTags = quotesWithTag.flatMap(
			(quote) => quote.tags?.filter((t) => t !== args.tag) || [],
		);

		// Get co-occurring tags from categories
		const coCategoryTags = categoriesWithTag.flatMap(
			(category) => category.tags?.filter((t) => t !== args.tag) || [],
		);

		// Count co-occurrences
		const coCounts = [...coQuoteTags, ...coCategoryTags].reduce(
			(acc, tag) => {
				acc[tag] = (acc[tag] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		return Object.entries(coCounts)
			.sort(([, a], [, b]) => b - a)
			.slice(0, 10)
			.map(([tag, count]) => ({ tag, count }));
	},
});
