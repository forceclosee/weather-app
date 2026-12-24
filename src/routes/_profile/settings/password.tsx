import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";

import { useMediaQuery } from "#/hook/use-media-query";
import { site } from "#/lib/site";

import ChangePasswordForm from "#/components/profile/change-password-form";
import { Link } from "#/components/ui/link";

export const Route = createFileRoute("/_profile/settings/password")({
	head: () => ({
		meta: [{ title: `Change Password | ${site.title}` }],
	}),
	component: RouteComponent,
});

function RouteComponent() {
	const isMobile = useMediaQuery("(width < 48rem)");

	return (
		<div className="mx-auto grid gap-12 py-8 inline-full max-inline-132">
			{isMobile && (
				<Link
					to="/settings"
					variant="secondary"
					className="gap-2 max-inline-max">
					<ChevronLeft strokeWidth={3} className="block-[1.1em] inline-auto" />
					<span>Back</span>
				</Link>
			)}

			<h1 className="text-center">Change Password</h1>

			<p>
				Forgot your password? use{" "}
				<Link
					variant="plain"
					to="/reset-password"
					className="inline-block text-text-primary hover-underline">
					Reset password
				</Link>{" "}
				instead
			</p>

			<ChangePasswordForm />
		</div>
	);
}
