import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import z from "zod";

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

export async function env() {
	return await z
		.object({ PASSWORD: z.string().min(1) })
		.parseAsync(process.env);
}
