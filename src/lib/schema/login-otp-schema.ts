import { z } from "zod";

export const loginOtpSchema = z.object({
	loginEmail: z.email("Please enter a valid email address"),
});

export type loginSchema = z.infer<typeof loginOtpSchema>;

export const verifyLoginOtpSchema = z.object({
	otp: z.string().min(6, "Please enter the 6 digit OTP"),
});

export type verifyOtpSchema = z.infer<typeof verifyLoginOtpSchema>;
