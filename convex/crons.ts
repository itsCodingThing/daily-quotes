import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.weekly(
	"recompute-stats-weekly",
	{
		dayOfWeek: "monday",
		hourUTC: 1,
	},
	internal.stats.computeAllStats,
	{},
);

export default crons;
