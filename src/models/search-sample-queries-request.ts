import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchSampleQueriesRequest = {
  /**
   * The natural language phrase to use for the semantic search. The phrase must be in English. The
   * length constraint is in characters, not words.
   */
  searchPhrase: string;
  /** The maximum number of results to return on a single page. The default value is 10. */
  maxResults?: number;
  /**
   * A token you can use to get the next page of results. The length constraint is in characters,
   * not words.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSampleQueriesRequestSchema: Schema<SearchSampleQueriesRequest> =
  s.object<SearchSampleQueriesRequest>(
    {
      searchPhrase: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        searchPhrase: "SearchPhrase",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
