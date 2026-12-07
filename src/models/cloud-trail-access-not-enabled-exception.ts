import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudTrailAccessNotEnabledException = {
  /** Brief description of the exception returned by the request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudTrailAccessNotEnabledExceptionSchema: Schema<CloudTrailAccessNotEnabledException> =
  s.object<CloudTrailAccessNotEnabledException>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
