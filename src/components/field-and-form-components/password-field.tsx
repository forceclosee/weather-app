import {
	useRef,
	useState,
	type Dispatch,
	type RefObject,
	type SetStateAction,
} from "react";

import { Check, Eye, EyeOff, X } from "lucide-react";

import { useFieldContext, useFormContext } from "#/hook/form";
import { passwordRules } from "#/lib/schema/password-schema";
import { toKebabCase } from "#/utils/attributes-helper";
import { classList, cn } from "#/utils/class-helper";

import { Field, Input } from "#/components/ui/base-field";
import { Popover } from "#/components/ui/base-popover";
import { Button } from "#/components/ui/aria-button";

interface Props {
	label: string;
	placeholder: string;
	havePasswordRules?: boolean;
}

export default function PasswordField({
	label,
	placeholder,
	havePasswordRules,
}: Props) {
	const form = useFormContext();
	const field = useFieldContext<string>();

	const inputRef = useRef<HTMLInputElement>(null);

	const inputContainerRef = useRef<HTMLDivElement>(null);

	const [inputType, setInputType] = useState<"password" | "text">("password");

	const [showPasswordRules, setShowPasswordRules] = useState(false);

	const { errors, isBlurred, isValid, isDirty } = field.state.meta;

	const fieldName = toKebabCase(field.name);

	return (
		<form.Subscribe selector={(state) => state.submissionAttempts}>
			{(submissionAttempts) => {
				const isInputInvalid =
					!isValid && (isBlurred || submissionAttempts > 0);

				const isInputValid = isValid && isDirty;

				return (
					<Field.Root className="group">
						<Field.Label>{label}</Field.Label>

						<div
							ref={inputContainerRef}
							className={cn(
								"grid grid-cols-[1fr_auto] items-center overflow-clip rounded-xl border border-border bg-bg-card transition-all duration-200 inline-full squircle focus-within:border-border-input focus-within:ring focus-within:ring-border-input focus-within:ring-inset hover:border-border-input hover:ring hover:ring-border-input hover:ring-inset",
								{
									"border-border-error focus-within:border-border-error focus-within:ring focus-within:ring-border-error focus-within:ring-inset hover:border-border-error hover:ring hover:ring-border-error hover:ring-inset":
										isInputInvalid,
								},
								{
									"border-border-success focus-within:border-border-success focus-within:ring focus-within:ring-border-success focus-within:ring-inset hover:border-border-success hover:ring hover:ring-border-success hover:ring-inset":
										isInputValid,
								},
							)}>
							<Input
								ref={inputRef}
								type={inputType}
								name={fieldName}
								placeholder={placeholder}
								value={field.state.value}
								className="ps-4"
								onChange={(e) => field.handleChange(e.target.value)}
								onFocus={() => setShowPasswordRules(true)}
								onBlur={() => {
									field.handleBlur();
									setShowPasswordRules(false);
								}}
								aria-invalid={isInputInvalid}
							/>

							{/* reveal password */}
							<RevealPasswordButton
								inputType={inputType}
								setInputType={setInputType}
							/>
						</div>

						{/* error message */}
						{isInputInvalid && (
							<Field.Error match={true}>{errors[0]?.message}</Field.Error>
						)}

						{/* password rules */}
						{havePasswordRules && (
							<PasswordRules
								ref={inputContainerRef}
								showPasswordRules={showPasswordRules}
								setShowPasswordRules={setShowPasswordRules}
								value={field.state.value}
							/>
						)}
					</Field.Root>
				);
			}}
		</form.Subscribe>
	);
}

interface RevealPasswordButtonProps {
	inputType: "password" | "text";
	setInputType: Dispatch<SetStateAction<"password" | "text">>;
}

function RevealPasswordButton({
	inputType,
	setInputType,
}: RevealPasswordButtonProps) {
	return (
		<Button
			variant="plain"
			className="rounded-lg -outline-offset-6 block-12 inline-12 squircle"
			onClick={() =>
				setInputType((prev) => (prev === "password" ? "text" : "password"))
			}
			aria-label="Toggle password visibility"
			aria-pressed={inputType === "text"}>
			{inputType === "password" ? (
				<Eye className="block-5 inline-auto" />
			) : (
				<EyeOff className="block-5 inline-auto" />
			)}
		</Button>
	);
}

interface PasswordRulesProps {
	ref: RefObject<HTMLDivElement | null>;
	showPasswordRules: boolean;
	setShowPasswordRules: Dispatch<SetStateAction<boolean>>;
	value: string;
}

function PasswordRules({
	ref,
	showPasswordRules,
	setShowPasswordRules,
	value,
}: PasswordRulesProps) {
	return (
		<Popover
			anchor={ref}
			open={showPasswordRules}
			onOpenChange={setShowPasswordRules}
			initialFocus={false}
			finalFocus={false}
			side="left"
			sideOffset={5}
			collisionAvoidance={{ fallbackAxisSide: "start" }}
			title="Password Rules"
			titleClassName="sr-only"
			className="max-inline-max">
			<ul>
				{passwordRules.map((rule) => {
					const isPassed = rule.test(value || "");

					return (
						<li
							key={rule.id}
							className={classList(
								"flex items-center gap-2",
								isPassed
									? "text-text-success-inverse font-medium"
									: "text-text-inverse-muted",
							)}>
							{isPassed ? (
								<Check
									strokeWidth={3}
									className="shrink-0 block-[1em] inline-auto"
								/>
							) : (
								<X
									strokeWidth={3}
									className="shrink-0 text-text-error-inverse block-[1em] inline-auto"
								/>
							)}

							<span>{rule.label}</span>
						</li>
					);
				})}
			</ul>
		</Popover>
	);
}
