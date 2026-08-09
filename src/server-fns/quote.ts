import { createServerFn } from "@tanstack/react-start";
import { fetchQuotesJsonGist } from "@/lib/github";
import { getRandomIntInclusive } from "@/lib/utils";

export const getRandomQuote = createServerFn({ method: "GET" }).handler(
	async () => {
		const gist = await fetchQuotesJsonGist();
		const n = getRandomIntInclusive(1, gist.length);
		return gist[n];
	},
);

export const getAllQuotes = createServerFn({ method: "GET" }).handler(
	async () => {
		const gist = await fetchQuotesJsonGist();
		return gist;
	},
);
