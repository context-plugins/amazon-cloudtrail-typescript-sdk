import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchSampleQueriesSearchResultSchema,
  type SearchSampleQueriesSearchResult,
} from "./search-sample-queries-search-result.js";

export type SearchSampleQueriesResponse = {
  /**
   * A list of objects containing the search results ordered from most relevant to least relevant.
   */
  searchResults?: SearchSampleQueriesSearchResult[];
  /** A token you can use to get the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSampleQueriesResponseSchema: Schema<SearchSampleQueriesResponse> =
  s.object<SearchSampleQueriesResponse>(
    {
      searchResults: s.optional(s.array(s.lazy(() => searchSampleQueriesSearchResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        searchResults: "SearchResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
