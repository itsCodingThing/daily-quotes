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
import { getAllQuotes } from "@/server-fns/quote";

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
						<p className="text-sm font-medium text-foreground"></p>
					</div>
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
