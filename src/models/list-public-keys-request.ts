import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPublicKeysRequest = {
  /**
   * Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail
   * digest files. If not specified, the current time is used, and the current public key is
   * returned.
   */
  startTime?: Date;
  /**
   * Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail
   * digest files. If not specified, the current time is used.
   */
  endTime?: Date;
  /** Reserved for future use. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPublicKeysRequestSchema: Schema<ListPublicKeysRequest> = s.object<ListPublicKeysRequest>(
  {
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
