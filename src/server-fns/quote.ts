import { createServerFn } from "@tanstack/react-start";
import { findQuotesJsonGist } from "@/lib/github";
import { getRandomIntInclusive } from "@/lib/utils";

interface Quote {
	title: string;
	content: string;
}

export const getRandomQuote = createServerFn({ method: "GET" }).handler(
	async () => {
		const gist = await findQuotesJsonGist();
		if (!gist.raw_url.length) {
			throw new Error("no raw url found");
		}

		const res = await fetch(gist.raw_url);
		const data: Quote[] = await res.json();

		const n = getRandomIntInclusive(1, data.length);
		return data[n];
	},
);
