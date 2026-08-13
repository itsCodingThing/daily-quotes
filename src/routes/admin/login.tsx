import { useMutation } from "@tanstack/react-query";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { LockIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/better-auth";
import { getSession } from "@/server-fns/auth";

export const Route = createFileRoute("/admin/login")({
	beforeLoad: async () => {
		const session = await getSession();
		if (session) {
			throw redirect({ to: "/admin/dashboard" });
		}

		return {};
	},
	component: LoginPage,
});

function LoginPage() {
	const navigate = Route.useNavigate();
	const mutation = useMutation({
		mutationFn: (data: FormData) =>
			authClient().signIn.email({
				email: (data.get("email") ?? "") as string,
				password: (data.get("password") ?? "") as string,
			}),
		onSuccess: () => {
			navigate({ to: "/admin/dashboard" });
		},
		onError: (error) => {
			console.log(error);
		},
	});
	const [showPassword, setShowPassword] = useState(false);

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
					onSubmit={(e) => {
						e.preventDefault();
						mutation.mutate(new FormData(e.currentTarget));
					}}
				>
					<FieldGroup>
						<Field>
							<FieldLabel
								htmlFor="email"
								className="text-sm font-medium text-foreground"
							>
								Email
							</FieldLabel>
							<Input
								required
								id="email"
								type="text"
								name="email"
								placeholder="Enter admin email"
								autoComplete="current-email"
							/>
						</Field>
						<Field>
							<FieldLabel
								htmlFor="password"
								className="text-sm font-medium text-foreground"
							>
								Password
							</FieldLabel>
							<Input
								required
								id="password"
								type={showPassword ? "text" : "password"}
								name="password"
								placeholder="Enter admin password"
								autoComplete="current-password"
							/>
							{mutation.isError && (
								<FieldError>{mutation.error.message}</FieldError>
							)}
						</Field>
						<Field orientation="horizontal">
							<Checkbox
								id="show-password"
								checked={showPassword}
								onCheckedChange={(checked) => {
									setShowPassword(checked.valueOf() as boolean);
								}}
							/>
							<FieldLabel htmlFor="show-password" className="font-normal">
								show password
							</FieldLabel>
						</Field>
						<Field orientation="horizontal">
							<Button
								disabled={mutation.isPending}
								type="submit"
								className="w-full"
							>
								Sign In
							</Button>
						</Field>
					</FieldGroup>
				</form>
			</div>
		</div>
	);
}
