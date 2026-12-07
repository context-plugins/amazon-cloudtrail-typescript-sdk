import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ResourceTag = {
  /** Specifies the ARN of the resource. */
  resourceId?: string;
  /** A list of tags. */
  tagsList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagSchema: Schema<ResourceTag> = s.object<ResourceTag>(
  {
    resourceId: s.optional(s.string()),
    tagsList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      resourceId: "ResourceId",
      tagsList: "TagsList",
    },
  },
  { additionalProperties: s.json() },
);
