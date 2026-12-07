import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEventConfigurationRequest = {
  /** The name of the trail for which you want to retrieve event configuration settings. */
  trailName?: string;
  /**
   * The Amazon Resource Name (ARN) or ID suffix of the ARN of the event data store for which you
   * want to retrieve event configuration settings.
   */
  eventDataStore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventConfigurationRequestSchema: Schema<GetEventConfigurationRequest> =
  s.object<GetEventConfigurationRequest>(
    {
      trailName: s.optional(s.string()),
      eventDataStore: s.optional(s.string()),
      _keysMap: {
        trailName: "TrailName",
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
