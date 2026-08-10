import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { z } from "zod";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function getRandomIntInclusive(min: number, max: number) {
	if (max < min) {
		return min;
	}

	const minCeiled = Math.ceil(min);
	const maxFloored = Math.floor(max);

	return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

export async function retreiveEnv() {
	const Env = z.object({
		ADMIN_PASSWORD: z.string().min(1),
		AUTH_SECRET: z.string().min(1),
		GITHUB_TOKEN: z.string().min(1),
	});

	return await Env.parseAsync(process.env);
}
