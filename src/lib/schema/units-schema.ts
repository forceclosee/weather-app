import z from "zod";

export const unitsSchema = z.object({
	temperature: z.enum(["celcius", "fahrenheit"]),
	windSpeed: z.enum(["kmh", "mph", "ms", "kn"]),
	precipitation: z.enum(["milimeters", "inch"]),
});

export type Units = z.infer<typeof unitsSchema>;
