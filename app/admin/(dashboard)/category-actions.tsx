"use client";

import { useMutation } from "convex/react";
import { EditIcon, Trash2Icon } from "@/components/icons";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

interface CategoryActionsProps {
	categoryId: Id<"categories">;
	categoryName: string;
}

export default function CategoryActions({
	categoryId,
	categoryName,
}: CategoryActionsProps) {
	const deleteCategory = useMutation(api.categories.deleteCategory);

	const handleDelete = async () => {
		if (
			!confirm(
				`Are you sure you want to delete the "${categoryName}" category?`,
			)
		) {
			return;
		}

		try {
			await deleteCategory({ id: categoryId });
			// Refresh the page to show updated data
			window.location.reload();
		} catch (error: any) {
			alert(error.message || "Failed to delete category");
		}
	};

	return (
		<div className="flex space-x-2">
			<a
				href={`/admin/categories/${categoryId}/edit`}
				className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium flex items-center"
			>
				<EditIcon className="w-4 h-4 mr-1" />
				Edit
			</a>
			<button
				onClick={handleDelete}
				className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium flex items-center"
			>
				<Trash2Icon className="w-4 h-4 mr-1" />
				Delete
			</button>
		</div>
	);
}
