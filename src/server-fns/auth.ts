import { createMiddleware, createServerFn } from "@tanstack/react-start";
import {
	getRequestHeader,
	setResponseHeader,
} from "@tanstack/react-start/server";
import { parseCookie, serializeCookie } from "cookie-es";
import { z } from "zod";

const LoginSchema = z.object({
	password: z.string(),
});

export const authMiddleware = createMiddleware({ type: "function" }).server(
	async ({ next }) => {
		const cookie = getRequestHeader("Cookie");
		if (!cookie) {
			throw new Error("unauthorized");
		}

		const data = parseCookie(cookie);

		return next({ context: { token: data } });
	},
);

export const login = createServerFn({ method: "POST" })
	.validator(async (data) => {
		if (data instanceof FormData) {
			const formData = Object.fromEntries(data.entries());

			try {
				return await LoginSchema.parseAsync(formData);
			} catch {
				throw new Error("need password");
			}
		}

		throw new Error("need password");
	})
	.handler(async ({ data }) => {
		if (data.password.length === 0) {
			return { success: false };
		}

		const cookie = serializeCookie("admin_auth", "true", {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24, // 24 hours
			path: "/",
		});

		setResponseHeader("Set-Cookie", cookie);

		console.log(cookie);

		return { success: true };
	});

export const logout = createServerFn({ method: "POST" }).handler(() => {
	setResponseHeader("Set-Cookie", "");
});

export const verify = createServerFn({ method: "GET" }).handler(() => {
	const cookie = getRequestHeader("Cookie");
	if (!cookie) {
		throw new Error("unauthorized");
	}

	return cookie;
});
