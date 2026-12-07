import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyResponse = {
  /**
   * The Amazon Resource Name (ARN) of the CloudTrail event data store, dashboard, or channel
   * attached to the resource-based policy. Example event data store ARN format:
   * arn:aws:cloudtrail:us-east-2:123456789012:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE
   * Example dashboard ARN format: arn:aws:cloudtrail:us-east-1:123456789012:dashboard/exampleDash
   * Example channel ARN format: arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890
   */
  resourceArn?: string;
  /**
   * The JSON-formatted string of the Amazon Web Services resource-based policy attached to the
   * CloudTrail event data store, dashboard, or channel.
   */
  resourcePolicy?: string;
  /**
   * The default resource-based policy that is automatically generated for the delegated
   * administrator of an Organizations organization. This policy will be evaluated in tandem with
   * any policy you submit for the resource. For more information about this policy, see Default
   * resource policy for delegated administrators.
   */
  delegatedAdminResourcePolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyResponseSchema: Schema<PutResourcePolicyResponse> =
  s.object<PutResourcePolicyResponse>(
    {
      resourceArn: s.optional(s.string()),
      resourcePolicy: s.optional(s.string()),
      delegatedAdminResourcePolicy: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        resourcePolicy: "ResourcePolicy",
        delegatedAdminResourcePolicy: "DelegatedAdminResourcePolicy",
      },
    },
    { additionalProperties: s.json() },
  );
