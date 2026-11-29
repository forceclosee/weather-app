import { cn } from "#/utils/class-helper";
import { Separator as BaseSeparator } from "@base-ui/react/separator";

interface Props extends Omit<BaseSeparator.Props, "className"> {
	className?: string;
}

export function Separator({
	orientation = "horizontal",
	className,
	...props
}: Props) {
	return (
		<BaseSeparator
			orientation={orientation}
			{...props}
			className={cn(
				"bg-border",
				{
					"block-px inline-full": orientation === "horizontal",
				},
				{ "block-full inline-px": orientation === "vertical" },
				className,
			)}
		/>
	);
}
