import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { querySchema, type Query } from "./query.js";

export type ListQueriesResponse = {
  /** Lists matching query results, and shows query ID, status, and creation time of each query. */
  queries?: Query[];
  /** A token you can use to get the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueriesResponseSchema: Schema<ListQueriesResponse> = s.object<ListQueriesResponse>(
  {
    queries: s.optional(s.array(s.lazy(() => querySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      queries: "Queries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
