import { z } from "zod";

import { unitsSchema } from "#/lib/schema/units-schema";

export const weatherParamsSchema = unitsSchema.extend({
	coordinates: z.object({
		latitude: z.number().min(-90).max(90),
		longitude: z.number().min(-180).max(180),
	}),
	timezone: z.string(),
	city: z.string(),
	province: z.string(),
	country: z.string(),
	countryCode: z.string(),
});
