import { zValidator } from "@hono/zod-validator";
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
	(c) => {
		const query = c.req.valid("query");

		return c.json({
			message: query,
		});
	},
);

export default server;
