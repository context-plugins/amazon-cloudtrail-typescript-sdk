import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";

export type ImportsListItem = {
  /** The ID of the import. */
  importId?: string;
  /** The status of the import. */
  importStatus?: ImportStatus;
  /** The ARN of the destination event data store. */
  destinations?: string[];
  /** The timestamp of the import's creation. */
  createdTimestamp?: Date;
  /** The timestamp of the import's last update. */
  updatedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importsListItemSchema: Schema<ImportsListItem> = s.object<ImportsListItem>(
  {
    importId: s.optional(s.string()),
    importStatus: s.optional(s.lazy(() => importStatusSchema)),
    destinations: s.optional(s.array(s.string())),
    createdTimestamp: s.optional(s.dateTime()),
    updatedTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      importId: "ImportId",
      importStatus: "ImportStatus",
      destinations: "Destinations",
      createdTimestamp: "CreatedTimestamp",
      updatedTimestamp: "UpdatedTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
