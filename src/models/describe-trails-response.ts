import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trailSchema, type Trail } from "./trail.js";

export type DescribeTrailsResponse = {
  /**
   * The list of trail objects. Trail objects with string values are only returned if values for the
   * objects exist in a trail's configuration. For example, SNSTopicName and SNSTopicARN are only
   * returned in results if a trail is configured to send SNS notifications. Similarly, KMSKeyId
   * only appears in results if a trail's log files are encrypted with KMS customer managed keys.
   */
  trailList?: Trail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrailsResponseSchema: Schema<DescribeTrailsResponse> = s.object<DescribeTrailsResponse>(
  {
    trailList: s.optional(s.array(s.lazy(() => trailSchema))),
  },
  { additionalProperties: s.json() },
);
