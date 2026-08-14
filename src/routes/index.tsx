import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import { toPng } from "html-to-image";
import { type RefObject, useRef } from "react";
import { GitHubButton } from "@/components/github-button";
import { DownloadIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getRandomQuote } from "@/server-fns/quote";

const randomQuoteQuery = () => {
	return queryOptions({
		queryKey: ["random-quote"],
		queryFn: async () => {
			return await getRandomQuote();
		},
		refetchOnWindowFocus: false,
		refetchInterval: false,
	});
};

export const Route = createFileRoute("/")({
	component: App,
	loader: ({ context }) => {
		context.queryClient.prefetchQuery(randomQuoteQuery());
	},
});

function App() {
	const captureRef = useRef<HTMLDivElement>(null);

	return (
		<main className="min-h-svh flex flex-col px-6 py-6">
			<div className="flex justify-between gap-2 mb-5">
				<Image
					src="/logo.png"
					layout="constrained"
					width={50}
					height={50}
					alt="logo"
				/>

				<div className="flex gap-2">
					<ThemeToggle />
					<GitHubButton />
					<Button
						variant="outline"
						size="icon"
						aria-label="Download quote as image"
						title="Download quote as image"
						onClick={async () => {
							if (!captureRef.current) return;
							try {
								const dataUrl = await toPng(captureRef.current, {
									pixelRatio: 2,
									cacheBust: true,
								});
								const link = document.createElement("a");
								link.download = "quote.png";
								link.href = dataUrl;
								link.click();
							} catch (error) {
								console.error("Failed to capture quote:", error);
							}
						}}
					>
						<DownloadIcon className="size-4" />
					</Button>
				</div>
			</div>
			<div className="flex-1 flex items-center justify-center">
				<QuoteCard ref={captureRef} />
			</div>
		</main>
	);
}

function QuoteCard({ ref }: { ref?: RefObject<HTMLDivElement | null> }) {
	const query = useSuspenseQuery(randomQuoteQuery());

	if (query.isPending) {
		return (
			<span className="text-3xl font-serif font-bold">
				Searching Inspiration...
			</span>
		);
	}

	if (query.isSuccess) {
		return (
			<Card
				ref={ref}
				className="w-full max-w-2xl rounded-2xl border border-border bg-card shadow-sm"
			>
				<CardContent>
					<p className="font-serif text-center text-3xl text-foreground">
						{query.data.content}
					</p>
					<cite className="mt-8 block text-base font-medium not-italic text-muted-foreground">
						&mdash; {query.data.title}
					</cite>
					<div className="mt-10 text-center border-t border-border pt-5 text-sm text-muted-foreground">
						created by itsCodingThing
					</div>
				</CardContent>
			</Card>
		);
	}

	return (
		<span className="text-3xl font-serif font-bold">
			Lost in Inspiration...
		</span>
	);
}
