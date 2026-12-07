import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchSampleQueriesSearchResult = {
  /** The name of a sample query. */
  name?: string;
  /** A longer description of a sample query. */
  description?: string;
  /** The SQL code of the sample query. */
  sql?: string;
  /** A value between 0 and 1 indicating the similarity between the search phrase and result. */
  relevance?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSampleQueriesSearchResultSchema: Schema<SearchSampleQueriesSearchResult> =
  s.object<SearchSampleQueriesSearchResult>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      sql: s.optional(s.string()),
      relevance: s.optional(s.float64()),
      _keysMap: {
        name: "Name",
        description: "Description",
        sql: "SQL",
        relevance: "Relevance",
      },
    },
    { additionalProperties: s.json() },
  );
