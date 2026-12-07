import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type RefreshScheduleFrequency = {
  /**
   * The unit to use for the refresh. For custom dashboards, the unit can be HOURS or DAYS. For the
   * Highlights dashboard, the Unit must be HOURS.
   */
  unit?: Unit;
  /**
   * The value for the refresh schedule. For custom dashboards, the following values are valid when
   * the unit is HOURS: 1, 6, 12, 24 For custom dashboards, the only valid value when the unit is
   * DAYS is 1. For the Highlights dashboard, the Value must be 6.
   */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshScheduleFrequencySchema: Schema<RefreshScheduleFrequency> =
  s.object<RefreshScheduleFrequency>(
    {
      unit: s.optional(s.lazy(() => unitSchema)),
      value: s.optional(s.int()),
      _keysMap: {
        unit: "Unit",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
