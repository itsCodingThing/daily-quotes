import z from "zod";
import { fetchQuery } from "convex/nextjs";
import { GithubIcon } from "@/components/icons";
import QuoteCard from "./quote-card";
import { api } from "@/convex/_generated/api";
import { getRandomIntInclusive } from "@/lib/utils";

const searchParamsSchema = z.object({
	category: z.string().default(""),
});

export default async function QuotePage(props: PageProps<"/">) {
	const searchParams = await props.searchParams;
	const params = await searchParamsSchema.parseAsync(searchParams);
	const metadata = await fetchQuery(api.metadata.getMetadata);

	let quote;
	if (params.category.length > 0) {
		quote = await fetchQuery(api.quotes.getRandomQuoteByCategory, {
			category: params.category,
		});
	} else {
		quote = await fetchQuery(api.quotes.getRandomQuote, {
			randomness: getRandomIntInclusive(1, metadata?.totalQuotes ?? 100),
		});
	}

	return (
		<div className="py-16 px-4 min-h-screen bg-gradient-to-br from-white via-gray-50 dark:from-gray-900 dark:via-gray-800 to-slate-50 dark:to-slate-900">
			<div className="max-w-4xl mx-auto space-y-8">
				{quote ? (
					<QuoteCard
						quote={{
							id: quote._id,
							author: quote.author,
							content: quote.content,
						}}
					/>
				) : null}

				<div className="space-y-2 text-center pt-16 border-t border-gray-200 dark:border-gray-700">
					<p className="text-sm text-gray-500 dark:text-gray-400">
						Created with passion and attention to detail
					</p>
					<div className="space-y-6">
						<a
							href="https://github.com/itsCodingThing"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
						>
							<GithubIcon className="w-4 h-4" />
							<span>created by itsCodingThing</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}
