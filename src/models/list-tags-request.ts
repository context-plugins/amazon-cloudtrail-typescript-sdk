import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsRequest = {
  /**
   * Specifies a list of trail, event data store, dashboard, or channel ARNs whose tags will be
   * listed. The list has a limit of 20 ARNs. Example trail ARN format:
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail Example event data store ARN format:
   * arn:aws:cloudtrail:us-east-2:123456789012:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE
   * Example dashboard ARN format: arn:aws:cloudtrail:us-east-1:123456789012:dashboard/exampleDash
   * Example channel ARN format: arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890
   */
  resourceIdList: string[];
  /** Reserved for future use. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsRequestSchema: Schema<ListTagsRequest> = s.object<ListTagsRequest>(
  {
    resourceIdList: s.array(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      resourceIdList: "ResourceIdList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
