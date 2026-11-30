import { useNavigate } from "@tanstack/react-router";

import { useAppForm } from "#/hook/form";
import { authClient } from "#/lib/auth-client";
import { changePasswordSchema } from "#/lib/schema/change-password-schema";

import { useToastManager } from "#/components/ui/base-toast";

export default function ChangePasswordForm() {
	const navigate = useNavigate();
	const toastManager = useToastManager();

	const form = useAppForm({
		defaultValues: {
			currentPassword: "",
			newPassword: "",
			confirmNewPassword: "",
		},
		validators: {
			onChange: changePasswordSchema,
			onSubmit: changePasswordSchema,
		},

		onSubmit: async ({ value, formApi }) => {
			const { error } = await authClient.changePassword({
				currentPassword: value.currentPassword,
				newPassword: value.newPassword,
				revokeOtherSessions: true,
			});

			if (error) {
				toastManager.add({
					type: "error",
					title: "Change password Failed",
					description: error.message
						? `${error.message}, Please try again later`
						: "Something went wrong, Please try again later",
				});

				return;
			}

			formApi.reset();

			toastManager.add({
				type: "success",
				title: "Change password successfully",
				description: "You have successfully change your password",
			});

			/* redirect to profile dashboard */
			navigate({ to: "/dashboard" });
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
				<form.AppField name="currentPassword">
					{(field) => (
						<field.PasswordField
							label="Current password"
							placeholder="Enter your current password"
						/>
					)}
				</form.AppField>

				<form.AppField name="newPassword">
					{(field) => (
						<field.PasswordField
							label="New password"
							placeholder="Create new password"
							havePasswordRules
						/>
					)}
				</form.AppField>

				<form.AppField name="confirmNewPassword">
					{(field) => (
						<field.PasswordField
							label="Confirm new password"
							placeholder="Enter your new password again"
						/>
					)}
				</form.AppField>

				<form.SubmitButton
					label="Change password"
					labelSubmitting={
						<span
							className="submit-loader"
							data-label="Changing password"></span>
					}
				/>
			</form.AppForm>
		</form>
	);
}
