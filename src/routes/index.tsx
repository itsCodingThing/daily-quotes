import { createFileRoute } from "@tanstack/react-router";
import { getRandomQuote } from "@/server-fns/quote";

export const Route = createFileRoute("/")({
	component: App,
	loader: async () => {
		return await getRandomQuote();
	},
});

function App() {
	const quote = Route.useLoaderData();

	return (
		<div className="h-svh min-h-svh bg-gray-700 flex flex-col justify-between items-center">
			<div className="space-y-8 w-2xl ">
				{quote && (
					<QuoteCard
						quote={{
							id: quote._id,
							author: quote.author,
							content: quote.content,
						}}
					/>
				)}
			</div>
			<a
				href="https://github.com/itsCodingThing"
				target="_blank"
				rel="noopener noreferrer"
				className="text-xl mb-3 font-medium"
			>
				<span>created by itsCodingThing</span>
			</a>
		</div>
	);
}

interface QuoteCardProps {
	quote: {
		id: string;
		author: string;
		content: string;
	};
}

function QuoteCard({ quote }: QuoteCardProps) {
	return (
		<div className="p-8 md:p-12">
			<div className="relative">
				<div className="text-6xl font-serif text-gray-200 dark:text-gray-700 leading-none opacity-50">
					&quot;
				</div>

				<p className="text-2xl md:text-3xl font-light text-white leading-relaxed tracking-tight relative z-10 pl-8">
					{quote.content}
				</p>

				<div className="text-6xl font-serif text-gray-200 dark:text-gray-700 leading-none opacity-50 rotate-180">
					&quot;
				</div>
			</div>

			<div className="flex items-center justify-between pt-8">
				<cite className="text-lg font-medium text-white not-italic">
					{quote.author}
				</cite>
			</div>
		</div>
	);
}
