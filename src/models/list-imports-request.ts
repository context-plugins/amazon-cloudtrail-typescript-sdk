import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";

export type ListImportsRequest = {
  /** The maximum number of imports to display on a single page. */
  maxResults?: number;
  /** The ARN of the destination event data store. */
  destination?: string;
  /** The status of the import. */
  importStatus?: ImportStatus;
  /** A token you can use to get the next page of import results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsRequestSchema: Schema<ListImportsRequest> = s.object<ListImportsRequest>(
  {
    maxResults: s.optional(s.int()),
    destination: s.optional(s.string()),
    importStatus: s.optional(s.lazy(() => importStatusSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      maxResults: "MaxResults",
      destination: "Destination",
      importStatus: "ImportStatus",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
