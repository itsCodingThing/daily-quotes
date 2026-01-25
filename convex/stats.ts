import { v } from "convex/values";
import { query } from "./_generated/server";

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

		// Recent activity
		const recentQuotes = quotes
			.sort((a, b) => b.updatedAt - a.updatedAt)
			.slice(0, 10);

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
			recentQuotes,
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
				lastUpdated:
					categoryQuotes.length > 0
						? Math.max(...categoryQuotes.map((q) => q.updatedAt))
						: null,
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
				acc[quote.author].lastUpdated = Math.max(
					acc[quote.author].lastUpdated,
					quote.updatedAt,
				);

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
			(acc, quote) => {
				const month = new Date(quote.createdAt).toISOString().slice(0, 7);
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
