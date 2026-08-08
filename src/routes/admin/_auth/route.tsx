import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import CollapsibleSidebar from "@/components/collapsible-sidebar";
import { verify } from "@/server-fns/auth";

export const Route = createFileRoute("/admin/_auth")({
	head: () => ({
		meta: [
			{
				title: "Quotes - Admin",
				description:
					"Elegant quotes with dark mode support. Discover daily inspiration, wisdom, and motivation from great minds with thoughtful typography.",
			},
		],
	}),
	beforeLoad: async () => {
		try {
			await verify();
			return {};
		} catch {
			throw redirect({ to: "/admin/login" });
		}
	},

	component: AdminLayout,
});

function AdminLayout() {
	return (
		<div className="h-dvh max-h-dvh bg-background text-foreground">
			<div className="flex">
				<CollapsibleSidebar />
				<main className="flex-1 bg-muted/40">
					<div className="h-dvh max-h-dvh overflow-y-auto">
						<Outlet />
					</div>
				</main>
			</div>
		</div>
	);
}
