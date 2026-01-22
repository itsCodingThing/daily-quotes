"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { api } from "@/convex/_generated/api";
import { fetchMutation } from "convex/nextjs";

const quoteSchema = z.object({
	content: z.string().min(1, "Content is required"),
	author: z.string().min(1, "Author is required"),
	category: z.string().min(1, "Category is required"),
	tags: z.string().optional(),
});

export async function createQuote(
	prevState: { error: string | null },
	formData: FormData,
) {
	const validation = quoteSchema.safeParse(
		Object.fromEntries(formData.entries()),
	);

	if (!validation.success) {
		const fieldErrors = z.flattenError(validation.error);
		const errorMessage = Object.values(fieldErrors).flat().join(", ");
		return { error: errorMessage };
	}

	try {
		console.log(validation.data);
		const { tags } = validation.data;

		const tagsArray = tags
			? tags
					.split(",")
					.map((tag) => tag.trim())
					.filter((tag) => tag.length > 0)
			: [];

		await fetchMutation(api.quotes.createQuote, {
			...validation.data,
			tags: tagsArray.length > 0 ? tagsArray : undefined,
		});

		revalidatePath("/admin/quotes");

		return { error: null };
	} catch (err) {
		console.log(err);
		return { error: "Failed to create quote" };
	}
}
