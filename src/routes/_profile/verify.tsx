import { createFileRoute, redirect } from "@tanstack/react-router";

import { site } from "#/lib/site";

import OtpVerifyEmailForm from "#/components/profile/otp-verify-email-form";
import ResendOtp from "#/components/profile/resend-otp";

export const Route = createFileRoute("/_profile/verify")({
	head: () => ({
		meta: [{ title: `Verify OTP | ${site.title}` }],
	}),

	beforeLoad: async ({ context }) => {
		if (!context.user || context.user?.emailVerified) {
			throw redirect({
				to: "/dashboard",
			});
		}
	},

	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="mx-auto grid gap-12 px-fluid-500 py-8 inline-full max-inline-132">
			<h1 className="text-center">Verify Code</h1>
			<ResendOtp type="email-verification" />
			<OtpVerifyEmailForm />
		</div>
	);
}
