import { createFileRoute } from "@tanstack/react-router";
import z from "zod";

import { site } from "#/lib/site";

import LoginForm from "#/components/auth/login-form";
import AuthCard from "#/components/shared/auth-card";
import { Separator } from "#/components/ui/base-separator";
import OtpLogin from "#/components/auth/otp-login";
import { Link } from "#/components/ui/link";

const loginSearchSchema = z.object({
	redirect: z.string().optional().catch("/"),
	mode: z.enum(["password", "otp"]).optional(),
});

export const Route = createFileRoute("/_auth/login")({
	head: () => ({
		meta: [{ title: `Login | ${site.title}` }],
	}),
	validateSearch: loginSearchSchema,
	component: RouteComponent,
});

function RouteComponent() {
	const { mode } = Route.useSearch();

	const passwordMode = !mode || mode === "password";

	return (
		<AuthCard type="login" title="Login">
			{passwordMode ? <LoginForm /> : <OtpLogin />}

			<div className="grid grid-cols-[1fr_auto_1fr] items-center">
				<Separator />
				<span className="px-3">OR</span>
				<Separator />
			</div>

			<Link
				variant="secondary"
				to="/login"
				search={(prev) => ({
					...prev,
					mode: passwordMode ? "otp" : "password",
				})}>
				{passwordMode ? "Login with OTP" : "Login with Password"}
			</Link>
		</AuthCard>
	);
}
