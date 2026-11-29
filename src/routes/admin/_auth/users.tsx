import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PlusIcon, SearchIcon, UsersIcon } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { getAllUsers } from "@/server-fns/user";

export const Route = createFileRoute("/admin/_auth/users")({
	component: RouteComponent,
	loader: async () => {
		return {
			users: await getAllUsers(),
		};
	},
});

function RouteComponent() {
	const { users } = Route.useLoaderData();

	return (
		<div className="p-8 grid grid-cols-3 gap-3">
			{/* Header */}
			<div className="col-span-3 flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-foreground">
						Users Management
					</h1>
					<p className="text-muted-foreground mt-1">
						Manage all users in your database
					</p>
				</div>

				<a
					href="/admin/users/add"
					className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
				>
					<PlusIcon className="w-4 h-4 mr-2" />
					Add New User
				</a>
			</div>

			{/* Statistics */}
			<div className="col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
					<div className="flex items-center">
						<UsersIcon className="w-8 h-8 text-muted-foreground mr-3" />
						<div>
							<h3 className="text-sm font-medium text-muted-foreground">
								Total Users
							</h3>
							<p className="text-2xl font-bold text-foreground">
								{users.length}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Quotes Table */}
			<div className="col-span-3 p-1 bg-card text-card-foreground border border-border rounded-lg">
				<div className="flex items-center justify-between p-4 pb-2">
					<h2 className="text-lg font-semibold">All Quotes</h2>
					<div className="relative w-full max-w-xs">
						<SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
						<Input
							type="search"
							placeholder="Search by author or quote..."
							className="pl-9"
						/>
					</div>
				</div>
				<div className="h-125 min-h-125 overflow-y-scroll">
					<table className="w-full">
						<thead className="bg-muted border-b border-border">
							<tr>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Name
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Email
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Created
								</th>
								<th className="text-left p-4 font-medium text-muted-foreground">
									Actions
								</th>
							</tr>
						</thead>
						<tbody>
							{users.map((user) => {
								return (
									<tr
										key={user.id}
										className="border-b border-border hover:bg-muted/50"
									>
										<td className="p-4">
											<div className="max-w-xs">
												<p className="text-sm text-foreground truncate">
													{user.name}
												</p>
											</div>
										</td>
										<td className="p-4">
											<p className="text-sm text-foreground">{user.email}</p>
										</td>
										<td className="p-4">
											<p className="text-sm text-muted-foreground">
												{user.createdAt.toDateString()}
											</p>
										</td>
										<td className="p-4">
											<div className="flex items-center gap-2"></div>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>

			<Outlet />
		</div>
	);
}
