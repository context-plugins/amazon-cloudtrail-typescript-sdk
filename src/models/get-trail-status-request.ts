import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTrailStatusRequest = {
  /**
   * Specifies the name or the CloudTrail ARN of the trail for which you are requesting status. To
   * get the status of a shadow trail (a replication of the trail in another Region), you must
   * specify its ARN. The following is the format of a trail ARN:
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail If the trail is an organization trail
   * and you are a member account in the organization in Organizations, you must provide the full
   * ARN of that trail, and not just the name.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrailStatusRequestSchema: Schema<GetTrailStatusRequest> = s.object<GetTrailStatusRequest>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
