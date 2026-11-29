import type { ReactNode } from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";

import { cn } from "#/utils/class-helper";

interface Props
	extends Pick<BasePopover.Root.Props, "open" | "onOpenChange">,
		Pick<
			BasePopover.Positioner.Props,
			"side" | "anchor" | "sideOffset" | "collisionAvoidance"
		>,
		BasePopover.Popup.Props {
	trigger?: ReactNode;
	triggerAriaLabel?: string;
	title: string;
	titleClassName?: string;
	className?: string;
	description?: string;
}

export function Popover({
	trigger,
	triggerAriaLabel,
	title,
	titleClassName,
	className,
	description,
	side = "top",
	children,
	open,
	onOpenChange,
	anchor,
	sideOffset = 5,
	collisionAvoidance,
	...props
}: Props) {
	return (
		<BasePopover.Root open={open} onOpenChange={onOpenChange}>
			{trigger && (
				<BasePopover.Trigger
					className="cursor-pointer"
					aria-label={triggerAriaLabel}>
					{trigger}
				</BasePopover.Trigger>
			)}

			<BasePopover.Portal>
				<BasePopover.Positioner
					side={side}
					sideOffset={sideOffset}
					anchor={anchor}
					collisionAvoidance={collisionAvoidance}>
					<BasePopover.Popup
						className={cn(
							"-translate-x-3 rounded-xl bg-bg-info p-4 duration-200 inline-[calc(100vw-2rem)] max-inline-88 squircle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-all motion-safe:data-ending-style:-translate-y-6 motion-safe:data-ending-style:scale-50 motion-safe:data-starting-style:-translate-y-6 motion-safe:data-starting-style:scale-50 motion-reduce:transition-opacity",
							className,
						)}
						{...props}>
						<BasePopover.Arrow className="base-arrow" />

						<BasePopover.Title
							className={cn("text-lg text-text-inverse", titleClassName)}>
							{title}
						</BasePopover.Title>

						{children}

						{description && (
							<BasePopover.Description className="mbs-4 text-base text-text-inverse/80 trim-text">
								{description}
							</BasePopover.Description>
						)}
					</BasePopover.Popup>
				</BasePopover.Positioner>
			</BasePopover.Portal>
		</BasePopover.Root>
	);
}
