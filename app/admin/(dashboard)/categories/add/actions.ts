import { api } from "@/convex/_generated/api";
import { fetchMutation } from "convex/nextjs";
import z from "zod";

const formSchema = z.object({
	name: z.string(),
	icon: z.string(),
	color: z.string(),
	description: z.string(),
	tags: z.string().transform((val) => {
		const list = val.split(",").filter((v) => {
			v = v.trim();
			if (v.length > 1) {
				return true;
			}

			return false;
		});

		return list;
	}),
});

type ActionState =
	| {
			success: true;
			form: z.input<typeof formSchema>;
	  }
	| {
			success: false;
			error: string;
	  };

export async function createCategory(
	state: ActionState,
	formData: FormData,
): Promise<ActionState> {
	const form = Object.fromEntries(formData);
	const payload = await formSchema.safeParseAsync(Object.fromEntries(formData));

	if (!payload.success) {
		console.log(payload.error);
		return { success: false, error: "failed to submit" };
	}

	const { data } = payload;
	console.log(data);
	const color = data.color.split(" ");
	const [baseColor, ...gradient] = color;

	try {
		const result = await fetchMutation(api.categories.createCategory, {
			name: data.name,
			icon: data.icon,
			color: baseColor,
			gradient: gradient.join(" "),
			tags: data.tags,
			description: "",
		});

		return { success: true, form: form as z.input<typeof formSchema> };
	} catch (error) {
		console.log(error);
		return { success: false, error: "failed to submit" };
	}
}
