import { createFileRoute } from "@tanstack/react-router";
import { ThemeToggle } from "@/components/theme-toggle";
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
		<main className="min-h-svh flex flex-col items-center justify-between px-6 py-10">
			<ThemeToggle className="fixed right-4 top-4 z-50" />
			<div className="flex flex-1 items-center justify-center">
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
			<footer className="text-sm text-muted-foreground">
				<a
					href="https://github.com/itsCodingThing"
					target="_blank"
					rel="noopener noreferrer"
				>
					created by itsCodingThing
				</a>
			</footer>
		</main>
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
		<blockquote className="w-full max-w-2xl px-6">
			<p className="font-serif text-3xl md:text-4xl leading-relaxed tracking-tight text-foreground">
				&ldquo;{quote.content}&rdquo;
			</p>
			<cite className="mt-8 block text-base font-medium not-italic text-muted-foreground">
				&mdash; {quote.author}
			</cite>
		</blockquote>
	);
}
