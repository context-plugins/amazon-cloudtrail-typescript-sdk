import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type RemoveTagsRequest = {
  /**
   * Specifies the ARN of the trail, event data store, dashboard, or channel from which tags should
   * be removed. Example trail ARN format: arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail
   * Example event data store ARN format:
   * arn:aws:cloudtrail:us-east-2:123456789012:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE
   * Example dashboard ARN format: arn:aws:cloudtrail:us-east-1:123456789012:dashboard/exampleDash
   * Example channel ARN format: arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890
   */
  resourceId: string;
  /** Specifies a list of tags to be removed. */
  tagsList: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsRequestSchema: Schema<RemoveTagsRequest> = s.object<RemoveTagsRequest>(
  {
    resourceId: s.string(),
    tagsList: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceId: "ResourceId",
      tagsList: "TagsList",
    },
  },
  { additionalProperties: s.json() },
);
