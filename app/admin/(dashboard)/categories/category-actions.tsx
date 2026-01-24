"use client";

import { useState, useTransition } from "react";
import { useMutation } from "convex/react";
import { EditIcon, LoaderCircleIcon, Trash2Icon } from "@/components/icons";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useRouter } from "next/navigation";
import Dialog from "@/components/dialog";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/card";
import { Button } from "@/components/button";

interface CategoryActionsProps {
	categoryId: Id<"categories">;
	categoryName: string;
}

export default function CategoryActions({
	categoryId,
	categoryName,
}: CategoryActionsProps) {
	const router = useRouter();
	const deleteCategory = useMutation(api.categories.deleteCategory);
	const [isPending, startTrantion] = useTransition();
	const [isOpen, setIsOpen] = useState(false);

	const handleDelete = () => {
		startTrantion(async () => {
			try {
				await deleteCategory({ id: categoryId });
			} catch (error) {
				console.log(error);
				console.log("Failed to delete category");
			}

			startTrantion(() => {
				router.refresh();
			});
		});
	};

	return (
		<div className="flex space-x-2">
			<a className="cursor-pointer text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium flex items-center">
				<EditIcon className="w-4 h-4 mr-1" />
				Edit
			</a>
			<button
				onClick={() => {
					setIsOpen(true);
				}}
				className="cursor-pointer text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium flex items-center"
			>
				{isPending ? (
					<LoaderCircleIcon className="w-4 h-4 animate-spin" />
				) : (
					<Trash2Icon className="w-4 h-4 mr-1" />
				)}
				Delete
			</button>
			<Dialog
				isOpen={isOpen}
				onClose={() => {
					setIsOpen(false);
				}}
				showCloseButton={false}
				closeOnOverlayClick={false}
			>
				<Card>
					<CardHeader>
						<CardTitle>Delete category</CardTitle>
						<CardDescription>
							are you sure you want to delete it
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="flex justify-end gap-2">
							<Button
								size="sm"
								onClick={() => {
									setIsOpen(false);
								}}
							>
								Close
							</Button>
							<Button variant="destructive" size="sm">
								Delete
							</Button>
						</div>
					</CardContent>
				</Card>
			</Dialog>
		</div>
	);
}
