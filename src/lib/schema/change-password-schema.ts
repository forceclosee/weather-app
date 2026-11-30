import z from "zod";
import { passwordSchema } from "#/lib/schema/password-schema";

export const changePasswordSchema = z
	.object({
		currentPassword: z.string().min(1, "Enter your current password"),
		newPassword: passwordSchema,
		confirmNewPassword: z.string().min(1, "Password does not match"),
	})
	.refine((data) => data.newPassword === data.confirmNewPassword, {
		message: "Password does not match",
		path: ["confirmNewPassword"],
	});

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;
