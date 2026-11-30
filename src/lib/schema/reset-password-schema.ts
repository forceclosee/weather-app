import z from "zod";
import { passwordSchema } from "#/lib/schema/password-schema";

export const resetPasswordSchema = z.object({
	email: z.email("Please enter a valid email address"),
});

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;

export const resetPasswordNewPasswordFormSchema = z.object({
	password: passwordSchema,
});

export type ResetPasswordNewPasswordFormSchema = z.infer<
	typeof resetPasswordNewPasswordFormSchema
>;

export const resetPasswordVerifySchema = z.object({
	otp: z.string().min(6, "Please enter the 6 digit OTP"),
});

export type ResetPasswordVerifySchema = z.infer<
	typeof resetPasswordVerifySchema
>;
