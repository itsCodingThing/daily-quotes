import { v } from "convex/values";
import type { Doc } from "./_generated/dataModel";
import { internalMutation, query } from "./_generated/server";

// Shared helpers used by the weekly stats cron (and reused below by the
// stored-stats queries). These mirror the realtime calculations exactly.

function computeQuoteStats(
	quotes: Doc<"quotes">[],
	categories: Doc<"categories">[],
) {
	const totalQuotes = quotes.length;

	const quotesByCategory = quotes.reduce(
		(acc, quote) => {
			acc[quote.category] = (acc[quote.category] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	const authorCounts = quotes.reduce(
		(acc, quote) => {
			acc[quote.author] = (acc[quote.author] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	const quotesWithTags = quotes.filter(
		(quote) => quote.tags && quote.tags.length > 0,
	);
	const totalTags = quotes.reduce(
		(acc, quote) => acc + (quote.tags?.length || 0),
		0,
	);

	return {
		totalQuotes,
		totalCategories: categories.length,
		totalAuthors: Object.keys(authorCounts).length,
		quotesByCategory,
		topAuthors: Object.entries(authorCounts)
			.sort(([, a], [, b]) => b - a)
			.slice(0, 10)
			.map(([author, count]) => ({ author, count })),
		quotesWithTags: quotesWithTags.length,
		quotesWithoutTags: totalQuotes - quotesWithTags.length,
		totalTags,
		averageTagsPerQuote: totalQuotes > 0 ? totalTags / totalQuotes : 0,
		recentQuotes: [],
	};
}

function computeCategoryStats(
	categories: Doc<"categories">[],
	quotes: Doc<"quotes">[],
) {
	return categories.map((category) => {
		const categoryQuotes = quotes.filter(
			(quote) => quote.category === category.name,
		);
		const quotesWithTags = categoryQuotes.filter(
			(quote) => quote.tags && quote.tags.length > 0,
		);

		return {
			name: category.name,
			icon: category.icon,
			color: category.color,
			storedQuoteCount: category.quoteCount,
			actualQuoteCount: categoryQuotes.length,
			quotesWithTags: quotesWithTags.length,
			tagsCount: category.tags?.length || 0,
			lastUpdated: Date.now(),
		};
	});
}

function computeAuthorStats(quotes: Doc<"quotes">[], limit = 20) {
	const authorStats = quotes.reduce(
		(acc, quote) => {
			if (!acc[quote.author]) {
				acc[quote.author] = {
					name: quote.author,
					quoteCount: 0,
					categories: new Set<string>(),
					tags: new Set<string>(),
					lastUpdated: 0,
				};
			}

			acc[quote.author].quoteCount++;
			acc[quote.author].categories.add(quote.category);
			acc[quote.author].lastUpdated = Date.now();
			quote.tags?.forEach((tag) => acc[quote.author].tags.add(tag));

			return acc;
		},
		{} as Record<
			string,
			{
				name: string;
				quoteCount: number;
				categories: Set<string>;
				tags: Set<string>;
				lastUpdated: number;
			}
		>,
	);

	return Object.values(authorStats)
		.sort((a, b) => b.quoteCount - a.quoteCount)
		.slice(0, limit)
		.map((stat) => ({
			name: stat.name,
			quoteCount: stat.quoteCount,
			categories: Array.from(stat.categories),
			tags: Array.from(stat.tags),
			lastUpdated: stat.lastUpdated,
		}));
}

function computeTagAnalytics(
	quotes: Doc<"quotes">[],
	categories: Doc<"categories">[],
	limit = 50,
) {
	const quoteTagUsage = quotes.reduce(
		(acc, quote) => {
			quote.tags?.forEach((tag) => {
				if (!acc[tag]) {
					acc[tag] = {
						tag,
						quoteUsage: 0,
						categoryUsage: 0,
						authors: new Set<string>(),
						categories: new Set<string>(),
					};
				}
				acc[tag].quoteUsage++;
				acc[tag].authors.add(quote.author);
				acc[tag].categories.add(quote.category);
			});
			return acc;
		},
		{} as Record<
			string,
			{
				tag: string;
				quoteUsage: number;
				categoryUsage: number;
				authors: Set<string>;
				categories: Set<string>;
			}
		>,
	);

	categories.forEach((category) => {
		category.tags?.forEach((tag) => {
			if (!quoteTagUsage[tag]) {
				quoteTagUsage[tag] = {
					tag,
					quoteUsage: 0,
					categoryUsage: 0,
					authors: new Set<string>(),
					categories: new Set<string>(),
				};
			}
			quoteTagUsage[tag].categoryUsage++;
		});
	});

	return Object.values(quoteTagUsage)
		.map((stat) => ({
			...stat,
			totalUsage: stat.quoteUsage + stat.categoryUsage,
			authors: Array.from(stat.authors),
			categories: Array.from(stat.categories),
			authorCount: stat.authors.size,
			categoryCount: stat.categories.size,
		}))
		.sort((a, b) => b.totalUsage - a.totalUsage)
		.slice(0, limit);
}

function computeContentInsights(quotes: Doc<"quotes">[]) {
	const quoteLengths = quotes.map((quote) => quote.content.length);
	const averageQuoteLength =
		quoteLengths.length > 0
			? quoteLengths.reduce((a, b) => a + b, 0) / quoteLengths.length
			: 0;
	const shortestQuote =
		quotes.length > 0
			? quotes.reduce((a, b) =>
					a.content.length < b.content.length ? a : b,
				)
			: null;
	const longestQuote =
		quotes.length > 0
			? quotes.reduce((a, b) =>
					a.content.length > b.content.length ? a : b,
				)
			: null;

	const authorCounts = quotes.reduce(
		(acc, quote) => {
			acc[quote.author] = (acc[quote.author] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	const singleQuoteAuthors = Object.entries(authorCounts).filter(
		([, count]) => count === 1,
	).length;

	const quotesByMonth = quotes.reduce(
		(acc) => {
			const month = new Date().toISOString().slice(0, 7);
			acc[month] = (acc[month] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	const quotesWithTags = quotes.filter(
		(quote) => quote.tags && quote.tags.length > 0,
	);

	return {
		averageQuoteLength: Math.round(averageQuoteLength),
		shortestQuote: shortestQuote
			? {
					content: shortestQuote.content,
					author: shortestQuote.author,
					length: shortestQuote.content.length,
				}
			: null,
		longestQuote: longestQuote
			? {
					content: longestQuote.content,
					author: longestQuote.author,
					length: longestQuote.content.length,
				}
			: null,
		totalAuthors: Object.keys(authorCounts).length,
		multiQuoteAuthors: Object.keys(authorCounts).length - singleQuoteAuthors,
		singleQuoteAuthors,
		tagCoverage: {
			quotesWithTags: quotesWithTags.length,
			quotesWithoutTags: quotes.length - quotesWithTags.length,
			coveragePercentage:
				quotes.length > 0
					? Math.round((quotesWithTags.length / quotes.length) * 100)
					: 0,
		},
		creationTimeline: Object.entries(quotesByMonth)
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([month, count]) => ({ month, count })),
	};
}

function computeSearchAnalytics(
	quotes: Doc<"quotes">[],
	categories: Doc<"categories">[],
) {
	const allText = [
		...quotes.map((q) => q.content),
		...quotes.map((q) => q.author),
		...categories.map((c) => c.name),
	]
		.join(" ")
		.toLowerCase();

	const words = allText.split(/\s+/).filter((word) => word.length > 2);
	const wordFrequency = words.reduce(
		(acc, word) => {
			acc[word] = (acc[word] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	return {
		totalSearchableWords: words.length,
		uniqueWords: Object.keys(wordFrequency).length,
		mostCommonWords: Object.entries(wordFrequency)
			.sort(([, a], [, b]) => b - a)
			.slice(0, 20)
			.map(([word, count]) => ({ word, count })),
	};
}

// Get comprehensive quote statistics
export const getQuoteStats = query({
	args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		// Total quotes
		const totalQuotes = quotes.length;

		// Quotes by category
		const quotesByCategory = quotes.reduce(
			(acc, quote) => {
				acc[quote.category] = (acc[quote.category] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		// Top authors
		const authorCounts = quotes.reduce(
			(acc, quote) => {
				acc[quote.author] = (acc[quote.author] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		// Tags statistics
		const quotesWithTags = quotes.filter(
			(quote) => quote.tags && quote.tags.length > 0,
		);
		const totalTags = quotes.reduce(
			(acc, quote) => acc + (quote.tags?.length || 0),
			0,
		);

		return {
			totalQuotes,
			totalCategories: categories.length,
			totalAuthors: Object.keys(authorCounts).length,
			quotesByCategory,
			topAuthors: Object.entries(authorCounts)
				.sort(([, a], [, b]) => b - a)
				.slice(0, 10)
				.map(([author, count]) => ({ author, count })),
			quotesWithTags: quotesWithTags.length,
			quotesWithoutTags: totalQuotes - quotesWithTags.length,
			totalTags,
			averageTagsPerQuote: totalQuotes > 0 ? totalTags / totalQuotes : 0,
			recentQuotes: [],
		};
	},
});

// Get category statistics
export const getCategoryStats = query({
	args: {},
	handler: async (ctx) => {
		const categories = await ctx.db.query("categories").collect();
		const quotes = await ctx.db.query("quotes").collect();

		return categories.map((category) => {
			const categoryQuotes = quotes.filter(
				(quote) => quote.category === category.name,
			);
			const quotesWithTags = categoryQuotes.filter(
				(quote) => quote.tags && quote.tags.length > 0,
			);

			return {
				name: category.name,
				icon: category.icon,
				color: category.color,
				storedQuoteCount: category.quoteCount,
				actualQuoteCount: categoryQuotes.length,
				quotesWithTags: quotesWithTags.length,
				tagsCount: category.tags?.length || 0,
				lastUpdated: Date.now(),
			};
		});
	},
});

// Get author statistics
export const getAuthorStats = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();

		const authorStats = quotes.reduce(
			(acc, quote) => {
				if (!acc[quote.author]) {
					acc[quote.author] = {
						name: quote.author,
						quoteCount: 0,
						categories: new Set(),
						tags: new Set(),
						lastUpdated: 0,
					};
				}

				acc[quote.author].quoteCount++;
				acc[quote.author].categories.add(quote.category);
				acc[quote.author].lastUpdated = Date.now();
				quote.tags?.forEach((tag) => acc[quote.author].tags.add(tag));

				return acc;
			},
			{} as Record<
				string,
				{
					name: string;
					quoteCount: number;
					categories: Set<string>;
					tags: Set<string>;
					lastUpdated: number;
				}
			>,
		);

		return Object.values(authorStats)
			.sort((a, b) => b.quoteCount - a.quoteCount)
			.slice(0, args.limit || 20)
			.map((stat) => ({
				name: stat.name,
				quoteCount: stat.quoteCount,
				categories: Array.from(stat.categories),
				tags: Array.from(stat.tags),
				lastUpdated: stat.lastUpdated,
			}));
	},
});

// Get tag statistics
export const getTagAnalytics = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		// Tag usage in quotes
		const quoteTagUsage = quotes.reduce(
			(acc, quote) => {
				quote.tags?.forEach((tag) => {
					if (!acc[tag]) {
						acc[tag] = {
							tag,
							quoteUsage: 0,
							categoryUsage: 0,
							authors: new Set(),
							categories: new Set(),
						};
					}
					acc[tag].quoteUsage++;
					acc[tag].authors.add(quote.author);
					acc[tag].categories.add(quote.category);
				});
				return acc;
			},
			{} as Record<
				string,
				{
					tag: string;
					quoteUsage: number;
					categoryUsage: number;
					authors: Set<string>;
					categories: Set<string>;
				}
			>,
		);

		// Tag usage in categories
		categories.forEach((category) => {
			category.tags?.forEach((tag) => {
				if (!quoteTagUsage[tag]) {
					quoteTagUsage[tag] = {
						tag,
						quoteUsage: 0,
						categoryUsage: 0,
						authors: new Set(),
						categories: new Set(),
					};
				}
				quoteTagUsage[tag].categoryUsage++;
			});
		});

		return Object.values(quoteTagUsage)
			.map((stat) => ({
				...stat,
				totalUsage: stat.quoteUsage + stat.categoryUsage,
				authors: Array.from(stat.authors),
				categories: Array.from(stat.categories),
				authorCount: stat.authors.size,
				categoryCount: stat.categories.size,
			}))
			.sort((a, b) => b.totalUsage - a.totalUsage)
			.slice(0, args.limit || 50);
	},
});

// Get content insights
export const getContentInsights = query({
	args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();

		// Quote length statistics
		const quoteLengths = quotes.map((quote) => quote.content.length);
		const averageQuoteLength =
			quoteLengths.reduce((a, b) => a + b, 0) / quoteLengths.length;
		const shortestQuote = quotes.reduce((a, b) =>
			a.content.length < b.content.length ? a : b,
		);
		const longestQuote = quotes.reduce((a, b) =>
			a.content.length > b.content.length ? a : b,
		);

		// Author diversity
		const authorCounts = quotes.reduce(
			(acc, quote) => {
				acc[quote.author] = (acc[quote.author] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		const singleQuoteAuthors = Object.entries(authorCounts).filter(
			([, count]) => count === 1,
		).length;

		// Creation timeline
		const quotesByMonth = quotes.reduce(
			(acc) => {
				const month = new Date().toISOString().slice(0, 7);
				acc[month] = (acc[month] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		// Tag coverage
		const quotesWithTags = quotes.filter(
			(quote) => quote.tags && quote.tags.length > 0,
		);

		return {
			averageQuoteLength: Math.round(averageQuoteLength),
			shortestQuote: {
				content: shortestQuote.content,
				author: shortestQuote.author,
				length: shortestQuote.content.length,
			},
			longestQuote: {
				content: longestQuote.content,
				author: longestQuote.author,
				length: longestQuote.content.length,
			},
			totalAuthors: Object.keys(authorCounts).length,
			multiQuoteAuthors: Object.keys(authorCounts).length - singleQuoteAuthors,
			singleQuoteAuthors,
			tagCoverage: {
				quotesWithTags: quotesWithTags.length,
				quotesWithoutTags: quotes.length - quotesWithTags.length,
				coveragePercentage:
					quotes.length > 0
						? Math.round((quotesWithTags.length / quotes.length) * 100)
						: 0,
			},
			creationTimeline: Object.entries(quotesByMonth)
				.sort(([a], [b]) => a.localeCompare(b))
				.map(([month, count]) => ({ month, count })),
		};
	},
});

// Get search analytics
export const getSearchAnalytics = query({
	args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		// Searchable content stats
		const allText = [
			...quotes.map((q) => q.content),
			...quotes.map((q) => q.author),
			...categories.map((c) => c.name),
		]
			.join(" ")
			.toLowerCase();

		const words = allText.split(/\s+/).filter((word) => word.length > 2);
		const wordFrequency = words.reduce(
			(acc, word) => {
				acc[word] = (acc[word] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>,
		);

		return {
			totalSearchableWords: words.length,
			uniqueWords: Object.keys(wordFrequency).length,
			mostCommonWords: Object.entries(wordFrequency)
				.sort(([, a], [, b]) => b - a)
				.slice(0, 20)
				.map(([word, count]) => ({ word, count })),
		};
	},
});

// Compute all stats once and store a snapshot. Called by the weekly cron in
// convex/crons.ts (and safe to call manually if a manual refresh is needed).
export const computeAllStats = internalMutation({
	args: {},
	handler: async (ctx) => {
		const quotes = await ctx.db.query("quotes").collect();
		const categories = await ctx.db.query("categories").collect();

		const statsId = await ctx.db.insert("stats", {
			computedAt: Date.now(),
			quoteStats: computeQuoteStats(quotes, categories),
			categoryStats: computeCategoryStats(categories, quotes),
			authorStats: computeAuthorStats(quotes),
			tagStats: computeTagAnalytics(quotes, categories),
			contentInsights: computeContentInsights(quotes),
			searchAnalytics: computeSearchAnalytics(quotes, categories),
		});

		// Keep only the most recent 12 weekly snapshots.
		const snapshots = await ctx.db
			.query("stats")
			.withIndex("by_computedAt")
			.order("desc")
			.collect();
		for (const snapshot of snapshots.slice(12)) {
			await ctx.db.delete(snapshot._id);
		}

		return statsId;
	},
});

// Retrieve the latest stored stats snapshot instead of recomputing in realtime.
export const getStoredStats = query({
	args: {},
	handler: async (ctx) => {
		return await ctx.db.query("stats").order("desc").first();
	},
});

// Retrieve the full history of stored weekly stats snapshots (newest first).
export const getStatsHistory = query({
	args: {},
	handler: async (ctx) => {
		return await ctx.db.query("stats").order("desc").collect();
	},
});

// Retrieve individual stored stat sections from the latest snapshot.
export const getStoredQuoteStats = query({
	args: {},
	handler: async (ctx) => {
		const stats = await ctx.db.query("stats").order("desc").first();
		return stats?.quoteStats ?? null;
	},
});

export const getStoredCategoryStats = query({
	args: {},
	handler: async (ctx) => {
		const stats = await ctx.db.query("stats").order("desc").first();
		return stats?.categoryStats ?? null;
	},
});

export const getStoredAuthorStats = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const stats = await ctx.db.query("stats").order("desc").first();
		if (!stats) return null;
		return args.limit ? stats.authorStats.slice(0, args.limit) : stats.authorStats;
	},
});

export const getStoredTagAnalytics = query({
	args: { limit: v.optional(v.number()) },
	handler: async (ctx, args) => {
		const stats = await ctx.db.query("stats").order("desc").first();
		if (!stats) return null;
		return args.limit ? stats.tagStats.slice(0, args.limit) : stats.tagStats;
	},
});

export const getStoredContentInsights = query({
	args: {},
	handler: async (ctx) => {
		const stats = await ctx.db.query("stats").order("desc").first();
		return stats?.contentInsights ?? null;
	},
});

export const getStoredSearchAnalytics = query({
	args: {},
	handler: async (ctx) => {
		const stats = await ctx.db.query("stats").order("desc").first();
		return stats?.searchAnalytics ?? null;
	},
});
