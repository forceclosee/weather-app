import z from "zod";

export const passwordRules = [
	{
		id: "length",
		label: "Password must be at least 8 characters",
		test: (val: string) => val.length >= 8,
	},
	{
		id: "uppercase",
		label: "Password must contain at least one uppercase letter",
		test: (val: string) => /[A-Z]/.test(val),
	},
	{
		id: "number",
		label: "Password must contain at least one number",
		test: (val: string) => /[0-9]/.test(val),
	},
	{
		id: "special",
		label: "Password must contain at least one special character",
		test: (val: string) => /[^a-zA-Z0-9]/.test(val),
	},
] as const;

export const passwordSchema = z.string().superRefine((value, ctx) => {
	for (const rule of passwordRules) {
		if (!rule.test(value)) {
			ctx.addIssue({ code: "custom", message: rule.label });
		}
	}
});
