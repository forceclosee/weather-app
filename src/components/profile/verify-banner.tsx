import type { MouseEvent } from "react";
import {
	getRouteApi,
	useNavigate,
	type LinkProps,
} from "@tanstack/react-router";

import { authClient } from "#/lib/auth-client";
import { Mail } from "lucide-react";

import { cn } from "#/utils/class-helper";

import { Link } from "#/components/ui/link";

interface Props {
	className?: string;
}

export default function VerifyBanner({ className }: Props) {
	const { user } = getRouteApi("__root__").useRouteContext();

	const navigate = useNavigate();

	const verifyRoute: LinkProps["to"] = "/verify";

	const handleClick = async (e: MouseEvent) => {
		e.preventDefault();

		if (!user) return;

		await authClient.emailOtp.sendVerificationOtp({
			email: user.email,
			type: "email-verification",
		});

		navigate({ to: verifyRoute });
	};

	return (
		<div
			className={cn(
				"flex flex-wrap items-center justify-between gap-2 rounded-xl bg-bg-info px-fluid-500 py-4 text-text-inverse max-block-max squircle",
				className,
			)}>
			<p>
				<Mail
					strokeWidth={3}
					className="me-2 inline-block block-[1.1em] inline-auto"
				/>
				<span>Please verify your email address to access all features.</span>
			</p>

			<Link to={verifyRoute} onClick={handleClick}>
				Verify Email
			</Link>
		</div>
	);
}
