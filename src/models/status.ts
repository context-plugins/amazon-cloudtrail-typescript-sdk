import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the refresh schedule is enabled. Set the value to ENABLED to enable the refresh
 * schedule, or to DISABLED to turn off the refresh schedule.
 */
export const Status = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
