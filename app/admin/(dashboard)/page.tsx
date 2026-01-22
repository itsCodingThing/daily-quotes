import { fetchQuery } from "convex/nextjs";
import {
	BarChart3Icon,
	BookOpenIcon,
	TagIcon,
	UsersIcon,
} from "@/components/icons";
import { api } from "@/convex/_generated/api";

export default async function AdminDashboard() {
	const [quoteStats, categoryStats] = await Promise.all([
		fetchQuery(api.stats.getQuoteStats),
		fetchQuery(api.stats.getCategoryStats),
	]);
	const stats = { quoteStats, categoryStats };

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold text-gray-900 dark:text-white">
					Admin Dashboard
				</h1>
				<p className="text-gray-600 dark:text-gray-400 mt-1">
					Overview of your quotes database
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<BookOpenIcon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Total Quotes
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{stats.quoteStats.totalQuotes}
							</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<TagIcon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Categories
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{stats.quoteStats.totalCategories}
							</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<UsersIcon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Authors
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{stats.quoteStats.totalAuthors}
							</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<div className="flex items-center">
						<BarChart3Icon className="w-8 h-8 text-gray-400 mr-3" />
						<div>
							<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
								Quotes with Tags
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{stats.quoteStats.quotesWithTags}
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
						Quick Actions
					</h3>
					<div className="flex gap-1 flex-col md:flex-row items-center justify-between">
						<a
							href="/admin/quotes/add"
							className="block w-full text-left px-4 py-3 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-lg transition-colors"
						>
							Add New Quote
						</a>
						<a
							href="/admin/categories/add"
							className="block w-full text-left px-4 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg transition-colors"
						>
							Add New Category
						</a>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
						Top Authors
					</h3>
					<div className="space-y-2">
						{stats.quoteStats.topAuthors.slice(0, 5).map((author) => (
							<div
								key={author.author}
								className="flex justify-between items-center"
							>
								<span className="text-sm text-gray-900 dark:text-white">
									{author.author}
								</span>
								<span className="text-sm text-gray-500 dark:text-gray-400">
									{author.count} quotes
								</span>
							</div>
						))}
					</div>
				</div>
			</div>

			<div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
				<h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
					Categories Overview
				</h3>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					{stats.categoryStats.map((category) => (
						<div
							key={category.name}
							className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
						>
							<div className="flex items-center justify-between mb-2">
								<span className="flex items-center">
									<span className="text-xl mr-2">{category.icon}</span>
									<span className="font-medium text-gray-900 dark:text-white">
										{category.name}
									</span>
								</span>
								<span className="text-sm text-gray-500 dark:text-gray-400">
									{category.actualQuoteCount} quotes
								</span>
							</div>
							<div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
								<div
									className="bg-gray-900 dark:bg-white h-2 rounded-full"
									style={{
										width: `${Math.min((category.actualQuoteCount / Math.max(...stats.categoryStats.map((c) => c.actualQuoteCount))) * 100, 100)}%`,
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
