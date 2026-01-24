import { cookies } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import { LockIcon } from "@/components/icons";

// Check if already authenticated
async function isAuthenticated(): Promise<boolean> {
	const cookieStore = await cookies();
	return cookieStore.get("admin_auth")?.value === "true";
}

async function login(formData: FormData) {
	const password = formData.get("password") as string;

	// Hardcoded authentication
	if (password === "admin123") {
		// Set secure cookie
		const cookieStore = await cookies();
		cookieStore.set("admin_auth", "true", {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24, // 24 hours
			path: "/",
		});

		redirect("/admin");
	} else {
		// Redirect back with error
		redirect("/admin/login?error=invalid");
	}
}

export default async function AdminLoginPage() {
	if (await isAuthenticated()) {
		redirect("/admin", RedirectType.replace);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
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

				<form action={login} className="space-y-6">
					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
						>
							Password
						</label>
						<input
							id="password"
							type="password"
							name="password"
							className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
							placeholder="Enter admin password"
							required
							autoComplete="current-password"
						/>
					</div>

					{/* Error state will be handled by redirect with query params */}

					<button
						type="submit"
						className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium py-3 px-4 rounded-lg transition-colors"
					>
						Sign In
					</button>
				</form>

				{/* Demo Note */}
				<div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
					<p className="text-xs text-gray-600 dark:text-gray-400 text-center">
						<strong>Demo Note:</strong> Use password{" "}
						<code className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">
							admin123
						</code>{" "}
						to access the admin panel.
					</p>
				</div>
			</div>
		</div>
	);
}
