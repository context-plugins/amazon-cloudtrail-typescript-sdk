import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCloudTrailOperationsApiSchema,
  type TypeAwsCloudTrailOperationsApi,
} from "./type-aws-cloud-trail-operations-api.js";

export type ContextKeySelector = {
  /**
   * Specifies the type of the event record field in ContextKeySelector. Valid values include
   * RequestContext, TagContext.
   */
  type: TypeAwsCloudTrailOperationsApi;
  /** A list of keys defined by Type to be included in CloudTrail enriched events. */
  equals: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contextKeySelectorSchema: Schema<ContextKeySelector> = s.object<ContextKeySelector>(
  {
    type: typeAwsCloudTrailOperationsApiSchema,
    equals: s.array(s.string()),
    _keysMap: {
      type: "Type",
      equals: "Equals",
    },
  },
  { additionalProperties: s.json() },
);
