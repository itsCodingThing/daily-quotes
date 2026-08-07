import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LockIcon } from "@/components/icons";
import { login } from "@/server-fns/auth";

export const Route = createFileRoute("/admin/login")({
	component: LoginPage,
});

function LoginPage() {
	const navigate = useNavigate();

	return (
		<div className="min-h-svh flex items-center justify-center p-4">
			<div className="max-w-md w-full bg-card text-card-foreground rounded-2xl border border-border shadow-xl p-8">
				<div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4">
					<LockIcon className="w-8 h-8" />
				</div>
				<h1 className="text-2xl font-bold mb-2 text-center">Admin Login</h1>
				<p className="text-muted-foreground mb-6 text-center">
					Enter your password to access the admin panel
				</p>

				<form
					className="space-y-6 my-4"
					onSubmit={async (e) => {
						e.preventDefault();

						const result = await login({ data: new FormData(e.currentTarget) });
						console.log(result);
						if (result.success) {
							navigate({ to: "/admin/dashboard" });
						}
					}}
				>
					<label
						htmlFor="password"
						className="block text-sm font-medium text-foreground mb-2"
					>
						Password
					</label>
					<input
						required
						id="password"
						type="password"
						name="password"
						className="w-full px-4 py-3 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-colors outline-none"
						placeholder="Enter admin password"
						autoComplete="current-password"
					/>

					<button
						type="submit"
						className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-colors"
					>
						Sign In
					</button>
				</form>
			</div>
		</div>
	);
}
