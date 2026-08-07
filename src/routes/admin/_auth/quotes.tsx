import { createFileRoute, Outlet } from "@tanstack/react-router";
import { BookOpenIcon, PlusIcon, TagIcon } from "@/components/icons";
import { getAllCategories } from "@/server-fns/category";
import { getAllQuotes } from "@/server-fns/quote";

export const Route = createFileRoute("/admin/_auth/quotes")({
	component: QutoesPage,
	loader: async () => {
		return {
			quotes: await getAllQuotes(),
			categories: await getAllCategories(),
		};
	},
});

function QutoesPage() {
	const { quotes, categories } = Route.useLoaderData();

	return (
		<div className="p-8 grid grid-cols-3 gap-3">
			{/* Header */}
			<div className="col-span-3 flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-foreground">
						Quotes Management
					</h1>
					<p className="text-muted-foreground mt-1">
						Manage all quotes in your database
					</p>
				</div>

				<a
					href="/admin/quotes/add"
					className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
				>
					<PlusIcon className="w-4 h-4 mr-2" />
					Add New Quote
				</a>
			</div>

			{/* Statistics */}
			<div className="col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<BookOpenIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Total Quotes
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{quotes.length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Total Categories
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{categories.length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Quotes with Tags
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{quotes.filter((q) => q.tags && q.tags.length > 0).length}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Quotes Table */}
			<div className="col-span-3 p-1 bg-card text-card-foreground border border-border rounded-lg">
				<div className="h-125 min-h-125 overflow-y-scroll">
					<table className="w-full">
						<thead className="bg-muted border-b border-border">
							<tr>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Content
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Author
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Category
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Tags
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Created
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Actions
								</th>
							</tr>
						</thead>
						<tbody>
							{quotes.map((quote) => (
								<tr
									key={quote._id}
									className="border-b border-border hover:bg-muted/50"
								>
									<td className="p-4">
										<div className="max-w-xs">
											<p className="text-sm text-foreground truncate">
												{quote.content}
											</p>
										</div>
									</td>
									<td className="p-4">
										<p className="text-sm text-foreground">{quote.author}</p>
									</td>
									<td className="p-4">
										<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
											{quote.category}
										</span>
									</td>
									<td className="p-4">
										{quote.tags && quote.tags.length > 0 ? (
											<div className="flex flex-wrap gap-1">
												{quote.tags.slice(0, 3).map((tag: string) => (
													<span
														key={tag}
														className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-muted text-muted-foreground"
													>
														{tag}
													</span>
												))}
												{quote.tags.length > 3 && (
													<span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium text-muted-foreground">
														+{quote.tags.length - 3}
													</span>
												)}
											</div>
										) : (
											<span className="text-xs text-muted-foreground">
												No tags
											</span>
										)}
									</td>
									<td className="p-4">
										<p className="text-sm text-muted-foreground">
											{new Date(quote._creationTime).toLocaleDateString()}
										</p>
									</td>
									<td className="p-4">aciton</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<Outlet />
		</div>
	);
}
