import { createServerFn } from "@tanstack/react-start";
import { db } from "@/db/db";
import { user } from "@/db/schema/auth";
import { ensureSession } from "./auth";

export const getAllUsers = createServerFn({ method: "GET" })
	.middleware([ensureSession])
	.handler(async () => {
		const results = db
			.select({
				id: user.id,
				name: user.name,
				email: user.email,
				createdAt: user.createdAt,
			})
			.from(user);
		return results;
	});
