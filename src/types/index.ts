import type { Location as InputLocation } from "#/lib/schema/location-schema";
import type { Units as UnitsSchema } from "#/lib/schema/units-schema";

export interface Units extends UnitsSchema {}

export type Temperature = UnitsSchema["temperature"];

export type WindSpeed = UnitsSchema["windSpeed"];

export type Precipitation = UnitsSchema["precipitation"];

export type Days =
	| "Today"
	| "Tomorrow"
	| "Sunday"
	| "Monday"
	| "Tuesday"
	| "Wednesday"
	| "Thursday"
	| "Friday"
	| "Saturday";

export interface Coordinates {
	latitude: number;
	longitude: number;
}

export interface Locations extends InputLocation {}
