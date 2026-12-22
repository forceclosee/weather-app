import { createFileRoute } from "@tanstack/react-router";

import { ChevronLeft } from "lucide-react";

import { useMediaQuery } from "#/hook/use-media-query";
import { site } from "#/lib/site";

import EditProfileForm from "#/components/profile/edit-profile-form";
import { Link } from "#/components/ui/link";

export const Route = createFileRoute("/_profile/settings/profile")({
	head: () => ({
		meta: [{ title: `Edit Profile | ${site.title}` }],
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

			<h1 className="text-center">Edit Profile</h1>

			<EditProfileForm />
		</div>
	);
}
