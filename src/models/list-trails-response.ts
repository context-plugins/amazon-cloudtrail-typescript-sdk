import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trailInfoSchema, type TrailInfo } from "./trail-info.js";

export type ListTrailsResponse = {
  /** Returns the name, ARN, and home Region of trails in the current account. */
  trails?: TrailInfo[];
  /**
   * The token to use to get the next page of results after a previous API call. If the token does
   * not appear, there are no more results to return. The token must be passed in with the same
   * parameters as the previous call. For example, if the original call specified an AttributeKey of
   * 'Username' with a value of 'root', the call with NextToken should include those same
   * parameters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTrailsResponseSchema: Schema<ListTrailsResponse> = s.object<ListTrailsResponse>(
  {
    trails: s.optional(s.array(s.lazy(() => trailInfoSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      trails: "Trails",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
