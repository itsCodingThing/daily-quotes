import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function POST(request: Request) {
	const formData = await request.formData();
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
