import { z } from "zod";
import { passwordSchema } from "#/lib/schema/password-schema";

export const signupSchema = z
	.object({
		signupName: z.string().min(2, "Name must be at least 2 characters"),
		signupEmail: z.email("Please enter a valid email address"),
		signupPassword: passwordSchema,
		signupConfirmPassword: z.string().min(1, "Password does not match"),
	})
	.refine((data) => data.signupPassword === data.signupConfirmPassword, {
		message: "Password does not match",
		path: ["signupConfirmPassword"],
	});

export type SignupSchema = z.infer<typeof signupSchema>;
