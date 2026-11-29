import { useState, type Dispatch, type SetStateAction } from "react";
import { getRouteApi, useNavigate } from "@tanstack/react-router";

import { useAppForm } from "#/hook/form";
import { authClient } from "#/lib/auth-client";
import {
	loginOtpSchema,
	verifyLoginOtpSchema,
} from "#/lib/schema/login-otp-schema";

import { useToastManager } from "#/components/ui/base-toast";
import ResendOtp from "#/components/profile/resend-otp";

export default function OtpLogin() {
	const [inputMode, setInputMode] = useState<"email" | "otp">("email");
	const [email, setEmail] = useState("");

	if (inputMode === "otp") {
		return (
			<>
				<ResendOtp type="sign-in" email={email} />
				<LoginVerifyOtpForm email={email} />
			</>
		);
	}

	return <EmailForm setInputMode={setInputMode} setEmail={setEmail} />;
}

interface EmailFormProps {
	setInputMode: Dispatch<SetStateAction<"email" | "otp">>;
	setEmail: Dispatch<SetStateAction<string>>;
}

function EmailForm({ setInputMode, setEmail }: EmailFormProps) {
	const toastManager = useToastManager();

	const form = useAppForm({
		defaultValues: {
			loginEmail: "",
		},
		validators: {
			onChange: loginOtpSchema,
			onSubmit: loginOtpSchema,
		},

		onSubmit: async ({ value, formApi }) => {
			const { error } = await authClient.emailOtp.sendVerificationOtp({
				email: value.loginEmail,
				type: "sign-in",
			});

			if (error) {
				toastManager.add({
					type: "error",
					title: "Failed to send OTP",
					description: error.message
						? `${error.message}, Please try again later`
						: "Something went wrong, Please try again later",
				});

				return;
			}

			toastManager.add({
				type: "success",
				title: "Successfully sent OTP",
				description: "OTP has been sent to your email address",
			});

			setInputMode("otp");
			setEmail(value.loginEmail);
			formApi.reset();
		},

		onSubmitInvalid() {
			const invalidInput = document.querySelector<HTMLInputElement>(
				"[aria-invalid='true']",
			);

			invalidInput?.focus();
		},
	});

	return (
		<form
			noValidate
			className="grid gap-6"
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}>
			<form.AppForm>
				<form.AppField name="loginEmail">
					{(field) => (
						<field.TextField
							type="email"
							label="Email"
							placeholder="Enter your email address"
						/>
					)}
				</form.AppField>

				<form.SubmitButton
					label="Send OTP"
					labelSubmitting={
						<span className="submit-loader" data-label="Sending OTP"></span>
					}
				/>
			</form.AppForm>
		</form>
	);
}

interface LoginVerifyOtpFormProps {
	email: string;
}

function LoginVerifyOtpForm({ email }: LoginVerifyOtpFormProps) {
	const navigate = useNavigate();

	const { redirect } = getRouteApi("/_auth/login").useSearch();

	const toastManager = useToastManager();

	const form = useAppForm({
		defaultValues: {
			otp: "",
		},
		validators: {
			onChange: verifyLoginOtpSchema,
			onSubmit: verifyLoginOtpSchema,
		},

		onSubmit: async ({ value, formApi }) => {
			const { data, error } = await authClient.signIn.emailOtp({
				email: email,
				otp: value.otp,
			});

			if (error) {
				toastManager.add({
					type: "error",
					title: "Login Failed",
					description: error.message
						? `${error.message}, Please try again later`
						: "Something went wrong, Please try again later",
				});

				return;
			}

			formApi.reset();

			toastManager.add({
				type: "success",
				title: "Login successfully",
				description: `Welcome back ${data.user.name}`,
			});

			// redirect to previous user route, fallback to homepage
			navigate({ to: redirect || "/", replace: true });
		},

		onSubmitInvalid() {
			const invalidInput = document.querySelector<HTMLInputElement>(
				"[aria-invalid='true']",
			);

			invalidInput?.focus();
		},
	});

	return (
		<form
			noValidate
			className="grid gap-6"
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}>
			<form.AppForm>
				<form.AppField name="otp">
					{(field) => <field.OtpField />}
				</form.AppField>

				<form.VerifyOtpSubmitButton
					label="Verify"
					labelSubmitting={
						<span className="submit-loader" data-label="Verifying"></span>
					}
				/>
			</form.AppForm>
		</form>
	);
}
