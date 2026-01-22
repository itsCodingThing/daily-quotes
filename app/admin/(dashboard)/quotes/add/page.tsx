"use client";

import { ArrowLeftIcon, LoaderCircleIcon } from "@/components/icons";
import CategorySelect from "./category-select";
import { createQuote } from "./actions";
import { useActionState } from "react";

export default function NewQuotePage() {
	const [state, formAction, isPending] = useActionState(createQuote, {
		error: null,
	});

	return (
		<div className="max-w-2xl mx-auto">
			<div className="mb-6">
				<a
					href="/admin"
					className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
				>
					<ArrowLeftIcon className="w-4 h-4 mr-2" />
					Back to Dashboard
				</a>
			</div>

			<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
				<div className="mb-6">
					<h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
						Create New Quote
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Add a new quote to your collection
					</p>
				</div>

				<form action={formAction} className="space-y-6">
					{state?.error && (
						<div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg">
							{state.error}
						</div>
					)}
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
							disabled={isPending}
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
							disabled={isPending}
						/>
					</div>

					<div>
						<label
							htmlFor="category"
							className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
						>
							Category
						</label>
						<CategorySelect disabled={isPending} />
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
							disabled={isPending}
						/>
					</div>

					<button
						type="submit"
						disabled={isPending}
						className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						{isPending ? (
							<>
								<LoaderCircleIcon className="w-4 h-4 animate-spin" />
								Creating Quote...
							</>
						) : (
							"Create Quote"
						)}
					</button>
				</form>
			</div>
		</div>
	);
}
