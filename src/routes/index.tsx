import { Await, createFileRoute } from "@tanstack/react-router";
import { GitHubButton } from "@/components/github-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { getRandomQuote } from "@/server-fns/quote";

export const Route = createFileRoute("/")({
	component: App,
	loader: () => {
		return {
			deferredQuote: getRandomQuote(),
		};
	},
});

function App() {
	return (
		<main className="min-h-svh flex flex-col items-center justify-between px-6 py-10">
			<img
				src="/logo.png"
				className="h-10 fixed left-4 top-4 z-50"
				alt="logo"
			/>
			<ThemeToggle className="fixed right-4 top-4 z-50" />
			<GitHubButton />
			<div className="flex flex-1 items-center justify-center">
				<QuoteCard />
			</div>
			<footer className="text-sm text-muted-foreground mt-5 md:mt-10">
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

function QuoteCard() {
	const { deferredQuote } = Route.useLoaderData();

	return (
		<Await
			promise={deferredQuote}
			fallback={
				<span className="text-3xl font-serif font-bold">
					Searching Inspiration...
				</span>
			}
		>
			{(quote) => (
				<blockquote className="w-full max-w-2xl max-h-3xl px-6">
					<div className="w-full text-left">
						<span className="font-serif font-bold text-8xl w-full leading-relaxed tracking-tight text-foreground">
							&ldquo;
						</span>
					</div>
					<p className="font-serif px-5 md:px-10 text-3xl leading-relaxed tracking-tight text-foreground">
						{quote.content}
					</p>
					<div className="w-full text-right">
						<span className="font-serif font-bold text-8xl w-full text-right leading-relaxed tracking-tight text-foreground">
							&rdquo;
						</span>
					</div>
					<cite className="mt-8 block text-base font-medium not-italic text-muted-foreground">
						&mdash; {quote.title}
					</cite>
				</blockquote>
			)}
		</Await>
	);
}
