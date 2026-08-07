import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { createMiddleware, createServerFn } from "@tanstack/react-start";
import {
	getRequestHeader,
	setResponseHeader,
} from "@tanstack/react-start/server";
import { parseCookie, serializeCookie } from "cookie-es";
import { z } from "zod";

const LoginSchema = z.object({
	password: z.string().min(1),
});

const COOKIE_NAME = "admin_auth";
const SESSION_DAYS = 7;

function getAdminPassword(): string {
	return process.env.ADMIN_PASSWORD ?? "";
}

function getSigningSecret(): string {
	return process.env.AUTH_SECRET ?? getAdminPassword();
}

function isCookieSecure(): boolean {
	return process.env.NODE_ENV === "production";
}

function signPayload(payload: string, secret: string): Buffer {
	return createHmac("sha256", secret).update(payload).digest();
}

function verifyPassword(input: string): boolean {
	const password = getAdminPassword();
	if (!password || !input) {
		return false;
	}
	const expected = createHash("sha256").update(password).digest();
	const actual = createHash("sha256").update(input).digest();
	return timingSafeEqual(expected, actual);
}

function createSessionToken(): string {
	const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
	const payload = expires.toString(36);
	return `${payload}.${signPayload(payload, getSigningSecret()).toString("base64url")}`;
}

function verifySessionToken(token: string | undefined): boolean {
	const secret = getSigningSecret();
	if (!token || !secret) {
		return false;
	}
	const [payload, signature] = token.split(".");
	if (!payload || !signature) {
		return false;
	}
	const expires = Number.parseInt(payload, 36);
	if (Number.isNaN(expires) || expires <= Date.now()) {
		return false;
	}
	const expected = signPayload(payload, secret);
	const actual = Buffer.from(signature, "base64url");
	if (expected.length !== actual.length) {
		return false;
	}
	return timingSafeEqual(expected, actual);
}

function getSessionCookie(): string | undefined {
	const cookie = getRequestHeader("Cookie");
	if (!cookie) {
		return undefined;
	}
	return parseCookie(cookie)[COOKIE_NAME];
}

function authCookie(value: string, maxAge: number): string {
	return serializeCookie(COOKIE_NAME, value, {
		httpOnly: true,
		secure: isCookieSecure(),
		sameSite: "lax",
		maxAge,
		path: "/",
	});
}

export const authMiddleware = createMiddleware({ type: "function" }).server(
	({ next }) => {
		if (!verifySessionToken(getSessionCookie())) {
			throw new Error("unauthorized");
		}
		return next({ context: { authed: true } });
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
	.handler(({ data }) => {
		if (!verifyPassword(data.password)) {
			return { success: false };
		}

		const token = createSessionToken();
		setResponseHeader(
			"Set-Cookie",
			authCookie(token, SESSION_DAYS * 24 * 60 * 60),
		);

		return { success: true };
	});

export const logout = createServerFn({ method: "POST" }).handler(() => {
	setResponseHeader("Set-Cookie", authCookie("", 0));
});

export const verify = createServerFn({ method: "GET" }).handler(() => {
	if (!verifySessionToken(getSessionCookie())) {
		throw new Error("unauthorized");
	}
	return { authed: true };
});
