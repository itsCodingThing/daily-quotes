import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LockIcon } from "@/components/icons";
import { login } from "@/server-fns/auth";

export const Route = createFileRoute("/admin/login")({
	component: LoginPage,
});

function LoginPage() {
	const navigate = useNavigate();

	return (
		<div className="min-h-screen bg-gray-700 flex items-center justify-center p-4">
			<div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
				<div className="text-center mb-8">
					<div className="mx-auto w-16 h-16 bg-gray-900 dark:bg-white rounded-full flex items-center justify-center mb-4">
						<LockIcon className="w-8 h-8 text-white dark:text-gray-900" />
					</div>
					<h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
						Admin Login
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Enter your password to access the admin panel
					</p>
				</div>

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
						className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
					>
						Password
					</label>
					<input
						required
						id="password"
						type="password"
						name="password"
						className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
						placeholder="Enter admin password"
						autoComplete="current-password"
					/>

					<button
						type="submit"
						className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-lg transition-colors"
					>
						Sign In
					</button>
				</form>
			</div>
		</div>
	);
}
