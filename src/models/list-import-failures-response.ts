import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importFailureListItemSchema, type ImportFailureListItem } from "./import-failure-list-item.js";

export type ListImportFailuresResponse = {
  /** Contains information about the import failures. */
  failures?: ImportFailureListItem[];
  /** A token you can use to get the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportFailuresResponseSchema: Schema<ListImportFailuresResponse> =
  s.object<ListImportFailuresResponse>(
    {
      failures: s.optional(s.array(s.lazy(() => importFailureListItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        failures: "Failures",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
