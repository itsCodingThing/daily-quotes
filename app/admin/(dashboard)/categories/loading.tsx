import { LoaderCircleIcon } from "@/components/icons";

export default function CategoriesLoading() {
	return (
		<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
			<div className="text-center">
				<LoaderCircleIcon className="w-16 h-16 animate-spin text-gray-900 dark:text-white mx-auto mb-4" />
				<p className="text-gray-600 dark:text-gray-400 text-lg">
					Loading Categories Management...
				</p>
			</div>
		</div>
	);
}
