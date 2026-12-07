import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies an attribute on which to filter the events returned. */
export const AttributeKey = {
  EventId: "EventId",
  EventName: "EventName",
  ReadOnly: "ReadOnly",
  Username: "Username",
  ResourceType: "ResourceType",
  ResourceName: "ResourceName",
  EventSource: "EventSource",
  AccessKeyId: "AccessKeyId",
} as const;
export type AttributeKey = (typeof AttributeKey)[keyof typeof AttributeKey] | (string & {});

export const attributeKeySchema: EnumSchema<AttributeKey> = s.enumOf<AttributeKey>(AttributeKey);
