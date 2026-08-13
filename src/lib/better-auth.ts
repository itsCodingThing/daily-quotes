import { createClientOnlyFn, createServerOnlyFn } from "@tanstack/react-start";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";
import { createAuthClient } from "better-auth/react";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { db } from "@/db/db";
import * as authSchema from "@/db/schema/auth";

export const auth = createServerOnlyFn(() =>
	betterAuth({
		emailAndPassword: {
			enabled: true,
		},
		database: drizzleAdapter(db, {
			provider: "sqlite",
			schema: authSchema,
		}),
		plugins: [tanstackStartCookies()],
	}),
);

export const authClient = createClientOnlyFn(() =>
	createAuthClient({ fetchOptions: { throw: true } }),
);
