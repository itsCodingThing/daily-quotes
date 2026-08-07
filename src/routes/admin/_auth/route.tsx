import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import CollapsibleSidebar from "@/components/collapsible-sidebar";
import { verify } from "@/server-fns/auth";

export const Route = createFileRoute("/admin/_auth")({
	beforeLoad: async () => {
		try {
			const result = await verify();
			return {
				token: result,
			};
		} catch {
			throw redirect({ to: "/admin/login" });
		}
	},

	component: AdminLayout,
});

function AdminLayout() {
	return (
		<div className="h-dvh max-h-dvh bg-gray-700">
			<div className="flex">
				<CollapsibleSidebar />
				<main className="flex-1 bg-red-400">
					<div className="h-dvh max-h-dvh overflow-y-auto">
						<Outlet />
					</div>
				</main>
			</div>
		</div>
	);
}
