import { query } from "./_generated/server";

export const getMetadata = query({
	handler: async (ctx) => {
		return await ctx.db.query("metadata").first();
	},
});
