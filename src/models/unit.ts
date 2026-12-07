import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit to use for the refresh. For custom dashboards, the unit can be HOURS or DAYS. For the
 * Highlights dashboard, the Unit must be HOURS.
 */
export const Unit = {
  Hours: "HOURS",
  Days: "DAYS",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

export const unitSchema: EnumSchema<Unit> = s.enumOf<Unit>(Unit);
