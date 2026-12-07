import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopLoggingRequest = {
  /**
   * Specifies the name or the CloudTrail ARN of the trail for which CloudTrail will stop logging
   * Amazon Web Services API calls. The following is the format of a trail ARN.
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopLoggingRequestSchema: Schema<StopLoggingRequest> = s.object<StopLoggingRequest>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
