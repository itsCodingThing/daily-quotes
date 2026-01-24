import { ArrowLeftIcon } from "@/components/icons";
import AddQuoteForm from "./quote-form";

export default function NewQuotePage() {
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
					<AddQuoteForm />
				</div>
			</div>
		</div>
	);
}
