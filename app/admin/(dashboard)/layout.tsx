import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CollapsibleSidebar from "./collapsible-sidebar";

async function isAuthenticated(): Promise<boolean> {
	const cookieStore = await cookies();
	return cookieStore.get("admin_auth")?.value === "true";
}

export default async function DashboardLayout({
	children,
}: LayoutProps<"/admin">) {
	if (!(await isAuthenticated())) {
		redirect("/admin/login");
	}

	return (
		<div className="min-h-screen bg-gray-50 dark:bg-gray-900">
			<div className="flex">
				<CollapsibleSidebar />

				<main className="flex-1 p-8 transition-all duration-300 ml-0">
					{children}
				</main>
			</div>
		</div>
	);
}
