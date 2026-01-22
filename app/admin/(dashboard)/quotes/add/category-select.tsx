"use client";

import { LoaderCircleIcon } from "@/components/icons";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

interface CategorySelectProps {
	value?: string;
	onChange?: (value: string) => void;
	required?: boolean;
	disabled?: boolean;
}

export default function CategorySelect({
	value,
	onChange,
	required = true,
	disabled = false,
}: CategorySelectProps) {
	const categories = useQuery(api.categories.getAllCategories);

	if (!categories) {
		return <LoaderCircleIcon className="w-5 h-5 animate-spin" />;
	}

	return (
		<select
			id="category"
			name="category"
			value={value}
			onChange={(e) => onChange?.(e.target.value)}
			className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors disabled:opacity-50"
			required={required}
			defaultValue=""
			disabled={disabled}
		>
			<option value="" disabled>
				Select a category
			</option>
			{categories.map((category) => (
				<option key={category._id} value={category.name}>
					{category.name}
				</option>
			))}
		</select>
	);
}
