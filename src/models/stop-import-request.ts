import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopImportRequest = {
  /** The ID of the import. */
  importId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopImportRequestSchema: Schema<StopImportRequest> = s.object<StopImportRequest>(
  {
    importId: s.string(),
    _keysMap: {
      importId: "ImportId",
    },
  },
  { additionalProperties: s.json() },
);
