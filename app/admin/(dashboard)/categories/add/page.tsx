import AddCategoryForm from "./category-form";

export default function AddCategoryPage() {
	return (
		<div className="container mx-auto space-y-6">
			<h1 className="text-3xl font-bold text-gray-900 dark:text-white pb-0 mb-0">
				Add New Category
			</h1>
			<p className="text-gray-600 dark:text-gray-400">
				Create a new quote category
			</p>
			<div className="md:px-52">
				<AddCategoryForm />
			</div>
		</div>
	);
}
