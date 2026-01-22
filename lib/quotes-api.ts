import { Quote, QuoteCategory } from "@/types/quote";

// Fallback quotes for when API fails
const FALLBACK_QUOTES: Quote[] = [
	{
		id: "1",
		content: "The only way to do great work is to love what you do.",
		author: "Steve Jobs",
		category: "motivational",
	},
	{
		id: "2",
		content: "In the middle of difficulty lies opportunity.",
		author: "Albert Einstein",
		category: "wisdom",
	},
	{
		id: "3",
		content: "Life is what happens when you're busy making other plans.",
		author: "John Lennon",
		category: "life",
	},
	{
		id: "4",
		content:
			"The future belongs to those who believe in the beauty of their dreams.",
		author: "Eleanor Roosevelt",
		category: "success",
	},
	{
		id: "5",
		content: "A day without laughter is a day wasted.",
		author: "Charlie Chaplin",
		category: "humor",
	},
	{
		id: "6",
		content:
			"Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
		author: "Lao Tzu",
		category: "love",
	},
	{
		id: "7",
		content: "A friend is someone who knows all about you and still loves you.",
		author: "Elbert Hubbard",
		category: "friendship",
	},
	{
		id: "8",
		content:
			"Leadership is not about being in charge. It's about taking care of those in your charge.",
		author: "Simon Sinek",
		category: "leadership",
	},
	{
		id: "9",
		content:
			"Success is not final, failure is not fatal: it is the courage to continue that counts.",
		author: "Winston Churchill",
		category: "success",
	},
	{
		id: "10",
		content: "The only impossible journey is the one you never begin.",
		author: "Tony Robbins",
		category: "motivational",
	},
];

// Mock API for development - replace with real API later
const MOCK_QUOTES: Quote[] = [...FALLBACK_QUOTES];

export class QuoteAPI {
	private static quotes = MOCK_QUOTES;

	static async getRandomQuote(category?: QuoteCategory): Promise<Quote> {
		// Simulate API delay
		await new Promise((resolve) => setTimeout(resolve, 500));

		let filteredQuotes = this.quotes;
		if (category) {
			filteredQuotes = this.quotes.filter(
				(quote) => quote.category === category,
			);
		}

		if (filteredQuotes.length === 0) {
			// If no quotes in category, return random quote
			return this.quotes[Math.floor(Math.random() * this.quotes.length)];
		}

		return filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
	}

	static async getQuotesByCategory(category: QuoteCategory): Promise<Quote[]> {
		await new Promise((resolve) => setTimeout(resolve, 300));
		return this.quotes.filter((quote) => quote.category === category);
	}

	static async getAllQuotes(): Promise<Quote[]> {
		await new Promise((resolve) => setTimeout(resolve, 200));
		return this.quotes;
	}

	static async searchQuotes(query: string): Promise<Quote[]> {
		await new Promise((resolve) => setTimeout(resolve, 400));
		const lowercaseQuery = query.toLowerCase();
		return this.quotes.filter(
			(quote) =>
				quote.content.toLowerCase().includes(lowercaseQuery) ||
				quote.author.toLowerCase().includes(lowercaseQuery),
		);
	}
}
