import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type ListTagsResponse = {
  /** A list of resource tags. */
  resourceTagList?: ResourceTag[];
  /** Reserved for future use. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsResponseSchema: Schema<ListTagsResponse> = s.object<ListTagsResponse>(
  {
    resourceTagList: s.optional(s.array(s.lazy(() => resourceTagSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      resourceTagList: "ResourceTagList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
