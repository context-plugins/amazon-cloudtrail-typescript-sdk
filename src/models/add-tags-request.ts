import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsRequest = {
  /**
   * Specifies the ARN of the trail, event data store, dashboard, or channel to which one or more
   * tags will be added. The format of a trail ARN is:
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail The format of an event data store ARN
   * is:
   * arn:aws:cloudtrail:us-east-2:123456789012:eventdatastore/EXAMPLE-f852-4e8f-8bd1-bcf6cEXAMPLE
   * The format of a dashboard ARN is:
   * arn:aws:cloudtrail:us-east-1:123456789012:dashboard/exampleDash The format of a channel ARN is:
   * arn:aws:cloudtrail:us-east-2:123456789012:channel/01234567890
   */
  resourceId: string;
  /** Contains a list of tags, up to a limit of 50 */
  tagsList: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsRequestSchema: Schema<AddTagsRequest> = s.object<AddTagsRequest>(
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
