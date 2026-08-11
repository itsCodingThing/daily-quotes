import { Await, createFileRoute } from "@tanstack/react-router";
import { toPng } from "html-to-image";
import { useRef } from "react";
import { GitHubButton } from "@/components/github-button";
import { DownloadIcon } from "@/components/icons";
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
		</main>
	);
}

function QuoteCard() {
	const { deferredQuote } = Route.useLoaderData();
	const captureRef = useRef<HTMLDivElement>(null);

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
				<>
					<div
						ref={captureRef}
						className="w-full max-w-2xl rounded-2xl border border-border bg-card px-8 py-10 shadow-sm md:px-14"
					>
						<blockquote className="w-full">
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
						<div className="mt-10 border-t border-border pt-5 text-center text-sm text-muted-foreground">
							created by itsCodingThing
						</div>
					</div>
					<button
						type="button"
						onClick={() => downloadQuote(captureRef)}
						aria-label="Download quote as image"
						title="Download quote as image"
						className="fixed right-36 top-4 z-50 inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground/60 transition-colors hover:bg-muted/60 hover:text-foreground"
					>
						<DownloadIcon className="size-4" />
					</button>
				</>
			)}
		</Await>
	);
}

async function downloadQuote(ref: React.RefObject<HTMLDivElement | null>) {
	if (!ref.current) return;
	try {
		const dataUrl = await toPng(ref.current, {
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
}
