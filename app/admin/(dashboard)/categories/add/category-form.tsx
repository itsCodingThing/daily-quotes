"use client";

import { api } from "@/convex/_generated/api";
import { cn } from "@/lib/utils";
import { useMutation } from "convex/react";
import { ComponentProps, useState } from "react";
import z from "zod";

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

const formSchema = z.object({
	name: z.string(),
	icon: z.string(),
	color: z.string(),
	tags: z.array(z.string()),
});

type FormState = z.output<typeof formSchema> & { newTag: string };

export default function AddCategoryForm() {
	const createCategory = useMutation(api.categories.createCategory);
	const [formData, setFormData] = useState<FormState>({
		name: "",
		icon: CATEGORY_ICONS[0],
		color: CATEGORY_COLORS[0],
		tags: [],
		newTag: "",
	});

	const [isLoading, setIsLoading] = useState(false);

	const addTag = () => {
		if (
			formData.newTag.trim() &&
			!formData.tags.includes(formData.newTag.trim())
		) {
			setFormData((prev) => ({
				...prev,
				tags: [...prev.tags, prev.newTag.trim()],
				newTag: "",
			}));
		}
	};

	const removeTag = (tagToRemove: string) => {
		setFormData((prev) => ({
			...prev,
			tags: prev.tags.filter((tag) => tag !== tagToRemove),
		}));
	};

	const handleSubmit: ComponentProps<"form">["onSubmit"] = async (e) => {
		e.preventDefault();

		const payload = await formSchema.safeParseAsync(formData);

		if (!payload.success) {
			return console.log(payload.error);
		}

		console.log(payload.data);
		const { data } = payload;
		const color = data.color.split(" ");
		const [baseColor, ...gradient] = color;

		setIsLoading(true);
		try {
			const result = await createCategory({
				name: data.name,
				icon: data.icon,
				color: baseColor,
				gradient: gradient.join(" "),
				tags: data.tags,
				description: "",
			});

			console.log(result);
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="grid grid-cols-1 gap-5 md:grid-cols-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6"
		>
			<div>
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
					value={formData.name}
					onChange={(e) =>
						setFormData((prev) => ({ ...prev, name: e.target.value }))
					}
					className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white"
					placeholder="e.g., Motivation"
					autoComplete="off"
					required
				/>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Tags
				</label>
				<div className="flex space-x-2">
					<input
						type="text"
						value={formData.newTag}
						onChange={(e) =>
							setFormData((prev) => {
								if (prev.tags.length < 5) {
									return { ...prev, newTag: e.target.value };
								}
								return prev;
							})
						}
						className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white"
						placeholder="Add a tag..."
					/>
					<button
						type="button"
						onClick={addTag}
						className="px-4 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-lg transition-colors"
					>
						Add
					</button>
				</div>

				{formData.tags.length > 0 && (
					<div className="mt-3 flex flex-wrap gap-2">
						{formData.tags.map((tag) => (
							<span
								key={tag}
								className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
							>
								{tag}
								<button
									type="button"
									onClick={() => removeTag(tag)}
									className="ml-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
								>
									×
								</button>
							</span>
						))}
					</div>
				)}
			</div>

			<div className="col-span-2">
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Icon
				</label>
				<div className="grid grid-cols-5 gap-2">
					{CATEGORY_ICONS.map((icon) => (
						<button
							key={icon}
							type="button"
							onClick={() => setFormData((prev) => ({ ...prev, icon }))}
							className={cn(
								"p-3 rounded-lg border-2 transition-all cursor-pointer",
								formData.icon === icon
									? "border-gray-900 dark:border-white bg-gray-50 dark:bg-gray-700"
									: "border-gray-200 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500",
							)}
						>
							<span className="text-xl">{icon}</span>
						</button>
					))}
				</div>
			</div>

			<div className="col-span-2">
				<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
					Color
				</label>
				<div className="grid grid-cols-3 md:grid-cols-6 gap-3">
					{CATEGORY_COLORS.map((color) => {
						const [colorName, ...gradient] = color.split(" ");
						const colorGradient = gradient.join(" ");

						return (
							<button
								key={colorName}
								type="button"
								onClick={() => setFormData((prev) => ({ ...prev, color }))}
								className={cn(
									"p-4 rounded-lg border-2 transition-all cursor-pointer",
									formData.color === color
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
				</div>
			</div>

			<div className="col-span-2 flex justify-end space-x-4">
				<button
					type="submit"
					disabled={isLoading}
					className="cursor-pointer px-6 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-lg transition-colors disabled:opacity-50 flex items-center"
				>
					{isLoading ? (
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
