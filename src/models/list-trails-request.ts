import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTrailsRequest = {
  /**
   * The token to use to get the next page of results after a previous API call. This token must be
   * passed in with the same parameters that were specified in the original call. For example, if
   * the original call specified an AttributeKey of 'Username' with a value of 'root', the call with
   * NextToken should include those same parameters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTrailsRequestSchema: Schema<ListTrailsRequest> = s.object<ListTrailsRequest>(
  {
    nextToken: s.optional(s.string()),
    _keysMap: {
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
