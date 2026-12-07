import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListImportFailuresRequest = {
  /** The ID of the import. */
  importId: string;
  /** The maximum number of failures to display on a single page. */
  maxResults?: number;
  /** A token you can use to get the next page of import failures. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportFailuresRequestSchema: Schema<ListImportFailuresRequest> =
  s.object<ListImportFailuresRequest>(
    {
      importId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        importId: "ImportId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
