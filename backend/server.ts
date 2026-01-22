import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { except } from "hono/combine";

const server = new Hono().basePath("/api");

server.use(except(["/api/public/*"], bearerAuth({ token: "helloworld" })));

server.get("/quote", (c) => {
	return c.json({
		message: "Hello Next.js!",
	});
});

export default server;
