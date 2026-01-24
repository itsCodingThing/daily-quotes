import { api } from "@/convex/_generated/api";
import { getRandomIntInclusive } from "@/lib/utils";
import { zValidator } from "@hono/zod-validator";
import { fetchQuery } from "convex/nextjs";
import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { except } from "hono/combine";
import z from "zod";

const server = new Hono().basePath("/api");

server.use(except(["/api/public/*"], bearerAuth({ token: "helloworld" })));

server.get(
	"/quote",
	zValidator(
		"query",
		z.object({
			author: z.string().default(""),
			category: z.string().default(""),
		}),
	),
	async (c) => {
		const metadata = await fetchQuery(api.metadata.getMetadata);
		const quote = await fetchQuery(api.quotes.getRandomQuote, {
			randomness: getRandomIntInclusive(1, metadata?.totalQuotes ?? 10),
		});

		return c.json({
			data: quote,
		});
	},
);

export default server;
