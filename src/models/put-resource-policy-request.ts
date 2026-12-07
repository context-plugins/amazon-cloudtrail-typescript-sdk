import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyRequest = {
  /**
   * The Amazon Resource Name (ARN) of the CloudTrail event data store, dashboard, or channel
   * attached to the resource-based policy. Example event data store ARN format:
   * arn:aws:cloudtrail:us-east-2:123456789012:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE
   * Example dashboard ARN format: arn:aws:cloudtrail:us-east-1:123456789012:dashboard/exampleDash
   * Example channel ARN format: arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890
   */
  resourceArn: string;
  /**
   * A JSON-formatted string for an Amazon Web Services resource-based policy. For example
   * resource-based policies, see CloudTrail resource-based policy examples in the CloudTrail User
   * Guide.
   */
  resourcePolicy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyRequestSchema: Schema<PutResourcePolicyRequest> =
  s.object<PutResourcePolicyRequest>(
    {
      resourceArn: s.string(),
      resourcePolicy: s.string(),
      _keysMap: {
        resourceArn: "ResourceArn",
        resourcePolicy: "ResourcePolicy",
      },
    },
    { additionalProperties: s.json() },
  );
