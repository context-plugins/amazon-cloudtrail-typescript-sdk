import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListEventDataStoresRequest = {
  /** A token you can use to get the next page of event data store results. */
  nextToken?: string;
  /** The maximum number of event data stores to display on a single page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventDataStoresRequestSchema: Schema<ListEventDataStoresRequest> =
  s.object<ListEventDataStoresRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
