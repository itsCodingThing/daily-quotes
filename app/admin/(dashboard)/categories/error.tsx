"use client";

import { useEffect } from "react";
import { CircleXIcon } from "@/components/icons";

export default function CategoriesError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error("Categories Page Error:", error);
	}, [error]);

	return (
		<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
			<div className="text-center max-w-md mx-auto p-8">
				<div className="text-red-500 dark:text-red-400 mb-6">
					<CircleXIcon className="w-16 h-16 mx-auto" />
				</div>
				<h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
					Categories Error
				</h1>
				<p className="text-gray-600 dark:text-gray-400 mb-6">
					{error.message ||
						"Something went wrong loading the categories management page."}
				</p>
				<div className="space-y-4">
					<button
						onClick={reset}
						className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-3 px-4 rounded-lg transition-colors"
					>
						Try Again
					</button>
					<a
						href="/admin"
						className="block w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium py-3 px-4 rounded-lg transition-colors"
					>
						Back to Dashboard
					</a>
				</div>
			</div>
		</div>
	);
}
