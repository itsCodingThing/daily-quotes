import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { serializeCookie } from "cookie-es";
import { z } from "zod";
import { retreiveEnv } from "@/lib/utils";

const LoginSchema = z.object({
	password: z.string().min(1),
});

const COOKIE_NAME = "admin_auth";
const SESSION_DAYS = 7;

function createCookie(value: string, maxAge: number): string {
	return serializeCookie(COOKIE_NAME, value, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge,
		path: "/",
	});
}

export const authMiddleware = createMiddleware({ type: "function" }).server(
	({ next }) => {
		return next({ context: { authorized: true } });
	},
);

export const login = createServerFn({ method: "POST" })
	.validator(async (data) => {
		const isFormData = data instanceof FormData;
		if (!isFormData) {
			throw new Error("need password");
		}

		const formData = Object.fromEntries(data.entries());
		const result = await LoginSchema.safeParseAsync(formData);
		if (!result.success) {
			throw new Error("need password");
		}

		return result.data;
	})
	.handler(async ({ data }) => {
		const env = await retreiveEnv();

		if (!(data.password === env.ADMIN_PASSWORD)) {
			throw new Error("invalid password");
		}

		setResponseHeader(
			"Set-Cookie",
			createCookie("token", SESSION_DAYS * 24 * 60 * 60),
		);

		return { success: true };
	});

export const logout = createServerFn({ method: "POST" }).handler(() => {
	setResponseHeader("Set-Cookie", createCookie("", 0));
});

export const verify = createServerFn({ method: "GET" }).handler(() => {
	return { authed: true };
});
