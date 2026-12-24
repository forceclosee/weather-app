import { createFileRoute, getRouteApi, redirect } from "@tanstack/react-router";

import { site } from "#/lib/site";

import ProfileDetails from "#/components/profile/profile-details";
import VerifyBanner from "#/components/profile/verify-banner";

export const Route = createFileRoute("/_profile/dashboard")({
	head: () => ({
		meta: [{ title: `Dashboard | ${site.title}` }],
	}),

	beforeLoad: async ({ context, location }) => {
		if (!context.user) {
			throw redirect({
				to: "/login",
				search: { redirect: location.href },
			});
		}
	},

	component: RouteComponent,
});

function RouteComponent() {
	const { user } = getRouteApi("__root__").useRouteContext();

	return (
		<div className="mx-auto grid gap-8 px-fluid-500 py-8 inline-full max-inline-316">
			<h1 className="sr-only">Profile Dashboard</h1>

			{!user?.emailVerified && <VerifyBanner />}

			<div className="isolate grid overflow-clip rounded-xl squircle *:col-start-1 *:col-end-2 *:row-start-1 *:row-end-2">
				<div className="z-[-1] bg-bg-primary" aria-hidden></div>
				<ProfileDetails />
			</div>
		</div>
	);
}
