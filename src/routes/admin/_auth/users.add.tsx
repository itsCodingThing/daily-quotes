import { createFileRoute } from "@tanstack/react-router";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/_auth/users/add")({
	component: RouteComponent,
});

function RouteComponent() {
	const navigate = Route.useNavigate();

	return (
		<Dialog open>
			<DialogContent showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>Create New User</DialogTitle>
					<DialogDescription>Add a new admin user</DialogDescription>
				</DialogHeader>
				<form className="space-y-6">
					<div>
						<label
							htmlFor="name"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Name
						</label>
						<textarea
							id="name"
							name="name"
							rows={4}
							placeholder="Enter the name"
							required
							className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 outline-none placeholder:text-muted-foreground"
						/>
					</div>

					<div>
						<label
							htmlFor="email"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Email
						</label>
						<input
							id="email"
							name="email"
							type="text"
							placeholder="Enter email"
							required
							className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 outline-none placeholder:text-muted-foreground"
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium text-foreground mb-2"
						>
							Password
						</label>
						<input
							id="password"
							name="password"
							type="text"
							placeholder="Enter password"
							className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 outline-none placeholder:text-muted-foreground"
						/>
					</div>

					<button
						type="submit"
						className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						Create User
					</button>
					<button
						type="submit"
						className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						onClick={() => {
							navigate({ to: ".." });
						}}
					>
						Close
					</button>
				</form>
			</DialogContent>
		</Dialog>
	);
}
