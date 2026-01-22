"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { api } from "@/convex/_generated/api";
import { convex } from "@/lib/convex-provider";

const quoteSchema = z.object({
	content: z.string().min(1, "Content is required"),
	author: z.string().min(1, "Author is required"),
	category: z.string().min(1, "Category is required"),
	tags: z.string().optional(),
});

export async function createQuote(formData: FormData) {
	const content = formData.get("content") as string;
	const author = formData.get("author") as string;
	const category = formData.get("category") as string;
	const tags = formData.get("tags") as string;

	const validation = quoteSchema.safeParse({
		content,
		author,
		category,
		tags,
	});

	if (!validation.success) {
		const fieldErrors = validation.error.flatten().fieldErrors;
		const errorMessage = Object.values(fieldErrors).flat().join(", ");
		throw new Error(errorMessage);
	}

	try {
		const { content, author, category, tags } = validation.data;

		const tagsArray = tags
			? tags
					.split(",")
					.map((tag) => tag.trim())
					.filter((tag) => tag.length > 0)
			: [];

		await convex.mutation(api.quotes.createQuote, {
			content,
			author,
			category,
			tags: tagsArray.length > 0 ? tagsArray : undefined,
		});

		revalidatePath("/admin/quotes");
		redirect("/admin/quotes");
	} catch (err) {
		console.log(err);
		throw new Error("Failed to create quote");
	}
}
