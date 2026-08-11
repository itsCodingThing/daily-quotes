import { createFileRoute } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
	BarChart3Icon,
	BookOpenIcon,
	CalendarIcon,
	UsersIcon,
} from "@/components/icons";
import { Skeleton } from "@/components/ui/skeleton";
import { getAllQuotes } from "@/server-fns/quote";

type Quote = Awaited<ReturnType<typeof getAllQuotes>>[number];

export const Route = createFileRoute("/admin/_auth/dashboard")({
	component: DashboardPage,
	pendingComponent: DashboardSkeleton,
	pendingMs: 0,
	pendingMinMs: 200,
	loader: async () => {
		return getAllQuotes();
	},
});

function DashboardPage() {
	const quotes = Route.useLoaderData();

	if (!quotes || quotes.length === 0) {
		return (
			<div className="flex h-full items-center justify-center px-10 py-8">
				<div className="max-w-md rounded-lg border border-border bg-card p-8 text-center text-card-foreground">
					<BarChart3Icon className="mx-auto h-10 w-10 text-muted-foreground" />
					<h2 className="mt-4 text-lg font-semibold text-foreground">
						No quotes yet
					</h2>
					<p className="mt-2 text-sm text-muted-foreground">
						Add your first quote from the Quotes page to see stats here.
					</p>
				</div>
			</div>
		);
	}

	const { totalQuotes, authors, lastUpdated } = countStats(quotes);

	const topAuthors = [...authors.entries()]
		.sort((a, b) => b[1] - a[1])
		.slice(0, 5);

	return (
		<div className="space-y-6 px-10 py-8">
			<div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-foreground">
						Admin Dashboard
					</h1>
					<p className="mt-1 text-muted-foreground">
						Overview of your quotes database
					</p>
				</div>
				<div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-card-foreground">
					<CalendarIcon className="h-4 w-4 text-muted-foreground" />
					<div>
						<p className="text-xs text-muted-foreground">Last updated</p>
						<p className="text-sm font-medium text-foreground">
							{lastUpdated ? formatDate(lastUpdated) : "—"}
						</p>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<StatCard
					icon={BookOpenIcon}
					label="Total Quotes"
					value={totalQuotes}
				/>
				<StatCard icon={UsersIcon} label="Authors" value={authors.size} />
			</div>

			<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
				<h2 className="text-sm font-semibold text-foreground">Top Authors</h2>
				{topAuthors.length === 0 ? (
					<p className="mt-4 text-sm text-muted-foreground">No authors yet</p>
				) : (
					<ul className="mt-4 space-y-3">
						{topAuthors.map(([author, count]) => (
							<li
								key={author}
								className="flex items-center justify-between gap-4"
							>
								<span className="truncate text-sm text-foreground">
									{author}
								</span>
								<span className="shrink-0 text-sm font-medium text-muted-foreground">
									{count}
								</span>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
}

function countStats(quotes: Quote[]) {
	const authors = new Map<string, number>();
	let lastUpdated = "";

	for (const quote of quotes) {
		const author = quote.title.trim();
		if (author) {
			authors.set(author, (authors.get(author) ?? 0) + 1);
		}

		if (quote.createdAt > lastUpdated) {
			lastUpdated = quote.createdAt;
		}
	}

	return {
		totalQuotes: quotes.length,
		authors,
		lastUpdated,
	};
}

function formatDate(date: string) {
	return new Date(`${date.replace(" ", "T")}Z`).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

function StatCard({
	icon: Icon,
	label,
	value,
}: {
	icon: LucideIcon;
	label: string;
	value: number;
}) {
	return (
		<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
			<div className="flex items-center">
				<Icon className="mr-3 h-8 w-8 text-muted-foreground" />
				<div>
					<h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
					<p className="text-2xl font-bold text-foreground">{value}</p>
				</div>
			</div>
		</div>
	);
}

function DashboardSkeleton() {
	const statCards = ["total-quotes", "authors"];
	const rows = ["row-1", "row-2", "row-3", "row-4", "row-5"];

	return (
		<div className="space-y-6 px-10 py-8">
			<div className="flex items-start justify-between">
				<div>
					<Skeleton className="h-9 w-64" />
					<Skeleton className="mt-2 h-4 w-48" />
				</div>
				<Skeleton className="h-12 w-36" />
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				{statCards.map((key) => (
					<div
						key={key}
						className="rounded-lg border border-border bg-card p-6 text-card-foreground"
					>
						<Skeleton className="h-8 w-8" />
						<Skeleton className="mt-3 h-4 w-24" />
						<Skeleton className="mt-2 h-7 w-14" />
					</div>
				))}
			</div>

			<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
				<Skeleton className="h-5 w-32" />
				<div className="mt-4 space-y-3">
					{rows.map((row) => (
						<Skeleton key={row} className="h-4 w-full" />
					))}
				</div>
			</div>
		</div>
	);
}
