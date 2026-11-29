import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

interface Props extends ComponentPropsWithRef<"a"> {
	variant?: "plain" | "primary" | "secondary";
}

const BaseLink = ({
	ref,
	variant = "primary",
	children,
	className,
	...props
}: Props) => {
	return (
		<a
			ref={ref}
			className={cn(
				"flex cursor-pointer items-center justify-center font-medium text-text transition-all duration-200 max-block-max trim-text *:shrink-0 active:scale-95",
				{
					"rounded-xl bg-bg-primary px-4 scheme-dark min-block-10.75 squircle hover:bg-bg-primary-hover focus-visible:bg-bg-primary-hover":
						variant === "primary",
				},
				{
					"rounded-xl bg-bg-secondary px-4 min-block-10.75 squircle hover:bg-bg-secondary-hover focus-visible:bg-bg-secondary-hover":
						variant === "secondary",
				},
				className,
			)}
			{...props}>
			{children}
		</a>
	);
};

const CreatedLinkComponent = createLink(BaseLink);

export const Link: LinkComponent<typeof BaseLink> = (props) => {
	return <CreatedLinkComponent preload={"intent"} {...props} />;
};
