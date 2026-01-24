"use client";

import { cn } from "@/lib/utils";
import { useActionState, useState } from "react";
import { createCategory } from "./actions";
import { i } from "framer-motion/client";

const CATEGORY_COLORS = [
	"bg-blue-500 from-blue-400 to-blue-600",
	"bg-green-500 from-green-400 to-green-600",
	"bg-red-500 from-red-400 to-red-600",
	"bg-purple-500 from-purple-400 to-purple-600",
	"bg-pink-500 from-pink-400 to-pink-600",
	"bg-yellow-500 from-yellow-400 to-yellow-600",
];

const CATEGORY_ICONS = [
	"📚",
	"🎯",
	"💡",
	"🌟",
	"🔥",
	"💎",
	"🚀",
	"🌈",
	"🎨",
	"🏆",
];

export default function AddCategoryForm() {
	const [{ color, icon }, setCategoryIconColor] = useState({
		color: "",
		icon: "",
	});
	const [state, formAction, isPending] = useActionState(createCategory, {
		success: true,
		form: {
			name: "",
			description: "",
			tags: "",
			color: "",
			icon: "",
		},
	});

	return (
		<form
			action={formAction}
			className="grid grid-cols-1 gap-5 md:grid-cols-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6"
		>
			<div className="col-span-1">
				<label
					htmlFor="name"
					className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
				>
					Category Name *
				</label>
				<input
					id="name"
					name="name"
					type="text"
					className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white"
					placeholder="e.g., Motivation"
					autoComplete="off"
					required
				/>
			</div>

			<div className="col-span-1">
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Tags
				</label>
				<div className="flex space-x-2">
					<input
						name="tags"
						type="text"
						className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white"
						placeholder="Add a tag... eg. life, love"
					/>
				</div>
			</div>

			<div className="col-span-2">
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Description
				</label>
				<input
					name="description"
					type="text"
					className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white"
					placeholder="add small description..."
				/>
			</div>

			<div className="col-span-2">
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Icon
				</label>
				<div className="grid grid-cols-5 gap-2">
					{CATEGORY_ICONS.map((icn) => {
						return (
							<button
								key={icn}
								type="button"
								onClick={() => {
									setCategoryIconColor((prev) => ({ ...prev, icon: icn }));
								}}
								className={cn(
									"p-3 rounded-lg border-2 transition-all cursor-pointer",
									icon === icn
										? "border-gray-900 dark:border-white bg-gray-50 dark:bg-gray-700"
										: "border-gray-200 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500",
								)}
							>
								<span className="text-xl">{icn}</span>
							</button>
						);
					})}
					<input name="icon" defaultValue={icon} className="hidden" />
				</div>
			</div>

			<div className="col-span-2">
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Color
				</label>
				<div className="grid grid-cols-3 md:grid-cols-6 gap-3">
					{CATEGORY_COLORS.map((c) => {
						const [colorName, ...gradient] = c.split(" ");
						const colorGradient = gradient.join(" ");

						return (
							<button
								key={colorName}
								type="button"
								onClick={() =>
									setCategoryIconColor((prev) => ({ ...prev, color: c }))
								}
								className={cn(
									"p-4 rounded-lg border-2 transition-all cursor-pointer",
									color === c
										? "border-gray-900 dark:border-white"
										: "border-gray-200 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500",
								)}
							>
								<div className="space-y-2">
									<div className={`w-8 h-8 rounded ${colorName} mx-auto`}></div>
									<div
										className={`w-full h-2 rounded-full bg-gradient-to-r ${colorGradient}`}
									></div>
								</div>
							</button>
						);
					})}
					<input name="color" defaultValue={color} className="hidden" />
				</div>
			</div>

			<div className="col-span-2 flex justify-end space-x-4">
				<button
					type="submit"
					disabled={isPending}
					className="cursor-pointer px-6 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-lg transition-colors disabled:opacity-50 flex items-center"
				>
					{isPending ? (
						<>
							<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white dark:border-gray-900 mr-2"></div>
							Creating...
						</>
					) : (
						"Create Category"
					)}
				</button>
			</div>
		</form>
	);
}
