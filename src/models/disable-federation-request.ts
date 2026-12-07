import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableFederationRequest = {
  /**
   * The ARN (or ID suffix of the ARN) of the event data store for which you want to disable Lake
   * query federation.
   */
  eventDataStore: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFederationRequestSchema: Schema<DisableFederationRequest> =
  s.object<DisableFederationRequest>(
    {
      eventDataStore: s.string(),
      _keysMap: {
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
