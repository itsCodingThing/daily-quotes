import fs from "node:fs";

interface Quote {
	num: number;
	title: string;
	content: string;
}

// Read and parse original quotes
const originalData = fs.readFileSync("./lib/quotes.json", "utf8");
const quotes: Quote[] = JSON.parse(originalData);

console.log("Starting sanitization of", quotes.length, "quotes");

// Basic sanitization - fix spacing, quotes, punctuation, and remove special characters
const sanitizedQuotes = quotes
	.map((quote, index) => {
		const num = quote.num;

		// Skip invalid entries
		if (!quote.title || !quote.content || !num || num <= 0) {
			console.warn(
				"Skipping invalid quote at index",
				index,
				": missing required fields",
			);
			return null;
		}

		// Apply fixes
		let content = quote.content || "";
		content = content.trim(); // Remove leading/trailing spaces
		content = content.replace(/\s{2,}/g, " "); // Replace double spaces
		content = content.replace(/\s+([.,!?;:])/g, "$1"); // Remove space before punctuation
		content = content.replace(/([.,!?;:])\s+/g, "$1 "); // Remove space after punctuation
		content = content.replace(/\s*\.\s*/g, "."); // Ensure single space after periods
		content = content.replace(/[.!?]{2,}/g, (match) => match[0]); // Remove duplicate punctuation
		content = content.replace(/…/g, "..."); // Standardize ellipsis
		content = content.replace(/[\u2028]/g, ""); // Remove Unicode breaks
		content = content.replace(/["\''"""]/g, '"'); // Standardize quote marks

		return {
			randomness: num.toString(),
			author: quote.title.trim(),
			content: content.trim(),
			tags: [],
			category: "",
		};
	})
	.filter((q) => q !== null);

fs.writeFileSync(
	"./lib/quotes_sanitized.json",
	JSON.stringify(sanitizedQuotes, null, 2),
);
console.log("Sanitization complete!");
