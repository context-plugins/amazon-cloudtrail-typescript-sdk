import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importsListItemSchema, type ImportsListItem } from "./imports-list-item.js";

export type ListImportsResponse = {
  /** The list of returned imports. */
  imports?: ImportsListItem[];
  /** A token you can use to get the next page of import results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsResponseSchema: Schema<ListImportsResponse> = s.object<ListImportsResponse>(
  {
    imports: s.optional(s.array(s.lazy(() => importsListItemSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      imports: "Imports",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
