import { handle } from "hono/vercel";
import server from "@/backend/server";

export const GET = handle(server);
export const POST = handle(server);
