import { fetchQuery } from "convex/nextjs";
import { PlusIcon, TagIcon } from "@/components/icons";
import { api } from "@/convex/_generated/api";
import CategoryActions from "../category-actions";

export default async function AdminCategoriesPage() {
	const categories = await fetchQuery(api.categories.getAllCategories);

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">
						Categories Management
					</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-1">
						Manage quote categories
					</p>
				</div>

				<a
					href="/admin/categories/add"
					className="bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
				>
					<PlusIcon className="w-4 h-4 mr-2" />
					Add New Category
				</a>
			</div>

			{/* Statistics */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
								Total Quotes
							</h3>
							<p className="text-2xl font-bold text-gray-900 dark:text-white">
								{categories.reduce((sum, cat) => sum + cat.quoteCount, 0)}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Categories Table */}
			<div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
							<tr>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Name
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Icon
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Color
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Quote Count
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Tags
								</th>
								<th className="text-left p-4 font-medium text-gray-900 dark:text-white">
									Actions
								</th>
							</tr>
						</thead>
						<tbody>
							{categories.map((category) => (
								<tr
									key={category._id}
									className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
								>
									<td className="p-4">
										<p className="text-sm font-medium text-gray-900 dark:text-white">
											{category.name}
										</p>
									</td>
									<td className="p-4">
										<span className="text-2xl">{category.icon}</span>
									</td>
									<td className="p-4">
										<div className="flex items-center space-x-2">
											<div
												className={`w-6 h-6 rounded ${category.color}`}
											></div>
											<div
												className={`w-6 h-6 rounded bg-gradient-to-r ${category.gradient}`}
											></div>
										</div>
									</td>
									<td className="p-4">
										<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
											{category.quoteCount} quotes
										</span>
									</td>
									<td className="p-4">
										{category.tags && category.tags.length > 0 ? (
											<div className="flex flex-wrap gap-1">
												{category.tags.slice(0, 3).map((tag: string) => (
													<span
														key={tag}
														className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200"
													>
														{tag}
													</span>
												))}
												{category.tags.length > 3 && (
													<span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium text-gray-500 dark:text-gray-400">
														+{category.tags.length - 3}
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
										<CategoryActions
											categoryId={category._id}
											categoryName={category.name}
										/>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}
