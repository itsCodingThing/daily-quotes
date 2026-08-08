import { createFileRoute } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
	BarChart3Icon,
	BookOpenIcon,
	CalendarIcon,
	TagIcon,
	UsersIcon,
} from "@/components/icons";
import { Skeleton } from "@/components/ui/skeleton";
import { stats } from "@/server-fns/stats";

export const Route = createFileRoute("/admin/_auth/dashboard")({
	component: DashboardPage,
	pendingComponent: DashboardSkeleton,
	pendingMs: 0,
	pendingMinMs: 200,
	loader: async () => {
		return await stats();
	},
});

function DashboardPage() {
	const data = Route.useLoaderData();

	if (!data) {
		return (
			<div className="flex h-full items-center justify-center px-10 py-8">
				<div className="max-w-md rounded-lg border border-border bg-card p-8 text-center text-card-foreground">
					<BarChart3Icon className="mx-auto h-10 w-10 text-muted-foreground" />
					<h2 className="mt-4 text-lg font-semibold text-foreground">
						Stats aren't available yet
					</h2>
					<p className="mt-2 text-sm text-muted-foreground">
						Stats are computed by a weekly cron job. They'll appear here after
						the next run.
					</p>
				</div>
			</div>
		);
	}

	const { computedAt, quoteStats, categoryStats, tagStats, contentInsights } =
		data;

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
							{new Date(computedAt).toLocaleString()}
						</p>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
				<StatCard
					icon={BookOpenIcon}
					label="Total Quotes"
					value={quoteStats.totalQuotes}
				/>
				<StatCard
					icon={TagIcon}
					label="Categories"
					value={quoteStats.totalCategories}
				/>
				<StatCard
					icon={UsersIcon}
					label="Authors"
					value={quoteStats.totalAuthors}
				/>
				<StatCard
					icon={BarChart3Icon}
					label="Quotes with Tags"
					value={quoteStats.quotesWithTags}
				/>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
					<h3 className="mb-4 text-lg font-medium text-foreground">
						Quick Actions
					</h3>
					<div className="flex flex-col items-center justify-between gap-1 md:flex-row">
						<a
							href="/admin/quotes/add"
							className="block w-full rounded-lg bg-primary px-4 py-3 text-left text-primary-foreground transition-colors hover:bg-primary/90 md:w-auto"
						>
							Add New Quote
						</a>
						<a
							href="/admin/categories/add"
							className="block w-full rounded-lg bg-secondary px-4 py-3 text-left text-secondary-foreground transition-colors hover:bg-secondary/80 md:w-auto"
						>
							Add New Category
						</a>
					</div>
				</div>

				<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
					<h3 className="mb-4 text-lg font-medium text-foreground">
						Top Authors
					</h3>
					<div className="space-y-2">
						{quoteStats.topAuthors.slice(0, 5).map((author) => (
							<div
								key={author.author}
								className="flex items-center justify-between"
							>
								<span className="text-sm text-foreground">{author.author}</span>
								<span className="text-sm text-muted-foreground">
									{author.count} quotes
								</span>
							</div>
						))}
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
					<h3 className="mb-4 text-lg font-medium text-foreground">Top Tags</h3>
					<div className="space-y-2">
						{tagStats.slice(0, 5).map((tag) => (
							<div key={tag.tag} className="flex items-center justify-between">
								<span className="text-sm text-foreground">{tag.tag}</span>
								<span className="text-sm text-muted-foreground">
									{tag.totalUsage} uses
								</span>
							</div>
						))}
					</div>
				</div>

				<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
					<h3 className="mb-4 text-lg font-medium text-foreground">
						Content Insights
					</h3>
					<div className="space-y-3">
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">
								Avg quote length
							</span>
							<span className="text-sm font-medium text-foreground">
								{contentInsights.averageQuoteLength} chars
							</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">Shortest</span>
							<span className="max-w-[60%] truncate text-sm font-medium text-foreground">
								{contentInsights.shortestQuote?.author ?? "—"}
							</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">Longest</span>
							<span className="max-w-[60%] truncate text-sm font-medium text-foreground">
								{contentInsights.longestQuote?.author ?? "—"}
							</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">
								Tag coverage
							</span>
							<span className="text-sm font-medium text-foreground">
								{contentInsights.tagCoverage.coveragePercentage}%
							</span>
						</div>
					</div>
				</div>
			</div>

			<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
				<h3 className="mb-4 text-lg font-medium text-foreground">
					Categories Overview
				</h3>
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
					{categoryStats.map((category) => {
						const maxCount = Math.max(
							...categoryStats.map((c) => c.actualQuoteCount),
							1,
						);
						return (
							<div key={category.name} className="rounded-lg bg-muted/50 p-4">
								<div className="mb-2 flex items-center justify-between">
									<span className="flex items-center">
										<span className="mr-2 text-xl">{category.icon}</span>
										<span className="font-medium text-foreground">
											{category.name}
										</span>
									</span>
									<span className="text-sm text-muted-foreground">
										{category.actualQuoteCount} quotes
									</span>
								</div>
								<div className="h-2 w-full rounded-full bg-secondary">
									<div
										className="h-2 rounded-full bg-primary"
										style={{
											width: `${Math.min(
												(category.actualQuoteCount / maxCount) * 100,
												100,
											)}%`,
										}}
									/>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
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
	const statCards = [
		"total-quotes",
		"categories",
		"authors",
		"quotes-with-tags",
	];
	const authorRows = [
		"author-1",
		"author-2",
		"author-3",
		"author-4",
		"author-5",
	];
	const categoryRows = ["category-1", "category-2", "category-3"];

	return (
		<div className="space-y-6 px-10 py-8">
			<div className="flex items-start justify-between">
				<div>
					<Skeleton className="h-9 w-64" />
					<Skeleton className="mt-2 h-4 w-48" />
				</div>
				<Skeleton className="h-12 w-36" />
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
					<Skeleton className="h-5 w-32" />
					<div className="mt-4 space-y-2">
						<Skeleton className="h-11 w-full" />
						<Skeleton className="h-11 w-full" />
					</div>
				</div>
				<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
					<Skeleton className="h-5 w-24" />
					<div className="mt-4 space-y-3">
						{authorRows.map((key) => (
							<Skeleton key={key} className="h-4 w-full" />
						))}
					</div>
				</div>
			</div>

			<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
				<Skeleton className="h-5 w-40" />
				<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
					{categoryRows.map((key) => (
						<div key={key} className="rounded-lg bg-muted/50 p-4">
							<Skeleton className="h-4 w-32" />
							<Skeleton className="mt-3 h-2 w-full" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
