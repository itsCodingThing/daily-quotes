import { query } from "./_generated/server";

export const getMetadata = query({
  args: {},
	handler: async (ctx) => {
		return await ctx.db.query("metadata").first();
	},
});
