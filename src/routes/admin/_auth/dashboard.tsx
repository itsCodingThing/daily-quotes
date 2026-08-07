import { createFileRoute } from "@tanstack/react-router";
import {
	BarChart3Icon,
	BookOpenIcon,
	TagIcon,
	UsersIcon,
} from "@/components/icons";
import { stats } from "@/server-fns/stats";

export const Route = createFileRoute("/admin/_auth/dashboard")({
	component: DashboardPage,
	loader: async () => {
		return await stats();
	},
});

function DashboardPage() {
	const stats = Route.useLoaderData();

	return (
		<div className="space-y-6 px-10 py-8">
			<div>
				<h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
				<p className="text-muted-foreground mt-1">
					Overview of your quotes database
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<BookOpenIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Total Quotes
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{stats.quotes.totalQuotes}
							</p>
						</div>
					</div>
				</div>

				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Categories
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{stats.quotes.totalCategories}
							</p>
						</div>
					</div>
				</div>

				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<UsersIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Authors
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{stats.quotes.totalAuthors}
							</p>
						</div>
					</div>
				</div>

				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<BarChart3Icon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Quotes with Tags
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{stats.quotes.quotesWithTags}
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<h3 className="text-lg font-medium text-foreground mb-4">
						Quick Actions
					</h3>
					<div className="flex gap-1 flex-col md:flex-row items-center justify-between">
						<a
							href="/admin/quotes/add"
							className="block w-full text-left px-4 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors"
						>
							Add New Quote
						</a>
						<a
							href="/admin/categories/add"
							className="block w-full text-left px-4 py-3 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg transition-colors"
						>
							Add New Category
						</a>
					</div>
				</div>

				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<h3 className="text-lg font-medium text-foreground mb-4">
						Top Authors
					</h3>
					<div className="space-y-2">
						{stats.quotes.topAuthors.slice(0, 5).map((author) => (
							<div
								key={author.author}
								className="flex justify-between items-center"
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

			<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
				<h3 className="text-lg font-medium text-foreground mb-4">
					Categories Overview
				</h3>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					{stats.categories.map((category) => (
						<div key={category.name} className="p-4 bg-muted/50 rounded-lg">
							<div className="flex items-center justify-between mb-2">
								<span className="flex items-center">
									<span className="text-xl mr-2">{category.icon}</span>
									<span className="font-medium text-foreground">
										{category.name}
									</span>
								</span>
								<span className="text-sm text-muted-foreground">
									{category.actualQuoteCount} quotes
								</span>
							</div>
							<div className="w-full bg-secondary rounded-full h-2">
								<div
									className="bg-primary h-2 rounded-full"
									style={{
										width: `${Math.min((category.actualQuoteCount / Math.max(...stats.categories.map((c) => c.actualQuoteCount))) * 100, 100)}%`,
									}}
								></div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
