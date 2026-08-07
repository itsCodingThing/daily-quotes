import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/_auth/quotes/add")({
	component: AddQuotePage,
});

function AddQuotePage() {
	const navigate = Route.useNavigate();
	const { categories } = getRouteApi("/admin/_auth/quotes").useLoaderData();

	return (
		<Dialog open>
			<DialogContent showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>Create New Quote</DialogTitle>
					<DialogDescription>
						Add a new quote to your collection
					</DialogDescription>
				</DialogHeader>
				<form className="space-y-6">
					<div>
						<label
							htmlFor="content"
							className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
						>
							Content
						</label>
						<textarea
							id="content"
							name="content"
							className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors disabled:opacity-50"
							rows={4}
							placeholder="Enter the quote content"
							required
						/>
					</div>

					<div>
						<label
							htmlFor="author"
							className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
						>
							Author
						</label>
						<input
							id="author"
							name="author"
							type="text"
							className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors disabled:opacity-50"
							placeholder="Enter the author name"
							required
						/>
					</div>

					<div>
						<label
							htmlFor="tags"
							className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
						>
							Tags (comma-separated)
						</label>
						<input
							id="tags"
							name="tags"
							type="text"
							className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors disabled:opacity-50"
							placeholder="motivational, success, life (optional)"
						/>
					</div>

					<div>
						<label
							htmlFor="category"
							className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
						>
							Category
						</label>
						<select
							id="category"
							name="category"
							className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors disabled:opacity-50"
							required
							defaultValue=""
						>
							<option value="" disabled>
								Select a category
							</option>
							{categories.map((category) => (
								<option key={category.name} value={category.name}>
									{category.name}
								</option>
							))}
						</select>
					</div>

					<button
						type="submit"
						className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						Create Quote
					</button>
					<button
						type="submit"
						className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						onClick={() => {
							navigate({ to: ".." });
						}}
					>
						Close
					</button>
				</form>
			</DialogContent>
		</Dialog>
	);
}
