"use client";

import { useMutation } from "convex/react";
import { EditIcon, Trash2Icon } from "@/components/icons";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

interface QuoteActionsProps {
	quoteId: Id<"quotes">;
	quoteAuthor: string;
}

export default function QuoteActions({
	quoteId,
	quoteAuthor,
}: QuoteActionsProps) {
	const deleteQuote = useMutation(api.quotes.deleteQuote);

	const handleDelete = async (e: React.FormEvent) => {
		e.preventDefault();

		if (
			!confirm(`Are you sure you want to delete this quote by ${quoteAuthor}?`)
		) {
			return;
		}

		try {
			await deleteQuote({ id: quoteId });
			// Refresh the page to show updated data
			window.location.reload();
		} catch (error) {
			console.error("Failed to delete quote:", error);
			alert("Failed to delete quote");
		}
	};

	return (
		<div className="flex space-x-2">
			<a
				href={`/admin/quotes/${quoteId}/edit`}
				className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium flex items-center"
			>
				<EditIcon className="w-4 h-4 mr-1" />
				Edit
			</a>
			<form
				action={`/admin/quotes/${quoteId}/delete`}
				method="POST"
				onSubmit={handleDelete}
				className="inline"
			>
				<button
					type="submit"
					className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium flex items-center"
				>
					<Trash2Icon className="w-4 h-4 mr-1" />
					Delete
				</button>
			</form>
		</div>
	);
}
