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
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">
						Quotes Management
					</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">
						Manage all quotes in your database
					</p>
				</div>

				<a
					href="/admin/quotes/add"
					className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
				>
					<PlusIcon className="w-4 h-4 mr-2" />
					Add New Quote
				</a>
			</div>

			{/* Statistics */}
			<div className="col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<BookOpenIcon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Total Quotes
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{quotes.length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Total Categories
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{categories.length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Quotes with Tags
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{quotes.filter((q) => q.tags && q.tags.length > 0).length}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Quotes Table */}
			<div className="col-span-3 p-1 bg-white dark:bg-gray-800 border rounded-lg border-gray-200 dark:border-gray-700">
				<div className="h-125 min-h-125 overflow-y-scroll">
					<table className="w-full">
						<thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
							<tr>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Content
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Author
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Category
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Tags
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Created
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Actions
								</th>
							</tr>
						</thead>
						<tbody>
							{quotes.map((quote) => (
								<tr
									key={quote._id}
									className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
								>
									<td className="p-4">
										<div className="max-w-xs">
											<p className="text-sm text-gray-900 dark:text-white truncate">
												{quote.content}
											</p>
										</div>
									</td>
									<td className="p-4">
										<p className="text-sm text-gray-900 dark:text-white">
											{quote.author}
										</p>
									</td>
									<td className="p-4">
										<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
											{quote.category}
										</span>
									</td>
									<td className="p-4">
										{quote.tags && quote.tags.length > 0 ? (
											<div className="flex flex-wrap gap-1">
												{quote.tags.slice(0, 3).map((tag: string) => (
													<span
														key={tag}
														className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200"
													>
														{tag}
													</span>
												))}
												{quote.tags.length > 3 && (
													<span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium text-gray-500 dark:text-gray-400">
														+{quote.tags.length - 3}
													</span>
												)}
											</div>
										) : (
											<span className="text-xs text-gray-400 dark:text-gray-500">
												No tags
											</span>
										)}
									</td>
									<td className="p-4">
										<p className="text-sm text-gray-500 dark:text-gray-400">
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
