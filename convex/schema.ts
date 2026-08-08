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

	stats: defineTable({
		computedAt: v.number(),
		quoteStats: v.object({
			totalQuotes: v.number(),
			totalCategories: v.number(),
			totalAuthors: v.number(),
			quotesByCategory: v.record(v.string(), v.number()),
			topAuthors: v.array(
				v.object({
					author: v.string(),
					count: v.number(),
				}),
			),
			quotesWithTags: v.number(),
			quotesWithoutTags: v.number(),
			totalTags: v.number(),
			averageTagsPerQuote: v.number(),
			recentQuotes: v.array(v.any()),
		}),
		categoryStats: v.array(
			v.object({
				name: v.string(),
				icon: v.string(),
				color: v.string(),
				storedQuoteCount: v.number(),
				actualQuoteCount: v.number(),
				quotesWithTags: v.number(),
				tagsCount: v.number(),
				lastUpdated: v.number(),
			}),
		),
		authorStats: v.array(
			v.object({
				name: v.string(),
				quoteCount: v.number(),
				categories: v.array(v.string()),
				tags: v.array(v.string()),
				lastUpdated: v.number(),
			}),
		),
		tagStats: v.array(
			v.object({
				tag: v.string(),
				quoteUsage: v.number(),
				categoryUsage: v.number(),
				authors: v.array(v.string()),
				categories: v.array(v.string()),
				authorCount: v.number(),
				categoryCount: v.number(),
				totalUsage: v.number(),
			}),
		),
		contentInsights: v.object({
			averageQuoteLength: v.number(),
			shortestQuote: v.union(
				v.object({
					content: v.string(),
					author: v.string(),
					length: v.number(),
				}),
				v.null(),
			),
			longestQuote: v.union(
				v.object({
					content: v.string(),
					author: v.string(),
					length: v.number(),
				}),
				v.null(),
			),
			totalAuthors: v.number(),
			multiQuoteAuthors: v.number(),
			singleQuoteAuthors: v.number(),
			tagCoverage: v.object({
				quotesWithTags: v.number(),
				quotesWithoutTags: v.number(),
				coveragePercentage: v.number(),
			}),
			creationTimeline: v.array(
				v.object({
					month: v.string(),
					count: v.number(),
				}),
			),
		}),
		searchAnalytics: v.object({
			totalSearchableWords: v.number(),
			uniqueWords: v.number(),
			mostCommonWords: v.array(
				v.object({
					word: v.string(),
					count: v.number(),
				}),
			),
		}),
	}).index("by_computedAt", ["computedAt"]),
});
