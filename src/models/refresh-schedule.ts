import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  refreshScheduleFrequencySchema,
  type RefreshScheduleFrequency,
} from "./refresh-schedule-frequency.js";
import { statusSchema, type Status } from "./status.js";

export type RefreshSchedule = {
  frequency?: RefreshScheduleFrequency;
  /**
   * Specifies whether the refresh schedule is enabled. Set the value to ENABLED to enable the
   * refresh schedule, or to DISABLED to turn off the refresh schedule.
   */
  status?: Status;
  /**
   * The time of day in UTC to run the schedule; for hourly only refer to minutes; default is 00:00.
   */
  timeOfDay?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshScheduleSchema: Schema<RefreshSchedule> = s.object<RefreshSchedule>(
  {
    frequency: s.optional(s.lazy(() => refreshScheduleFrequencySchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    timeOfDay: s.optional(s.string()),
    _keysMap: {
      frequency: "Frequency",
      status: "Status",
      timeOfDay: "TimeOfDay",
    },
  },
  { additionalProperties: s.json() },
);
