import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ImportSourceSchema, type S3ImportSource } from "./s3-import-source.js";

export type ImportSource = {
  s3: S3ImportSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSourceSchema: Schema<ImportSource> = s.object<ImportSource>(
  {
    s3: s3ImportSourceSchema,
    _keysMap: {
      s3: "S3",
    },
  },
  { additionalProperties: s.json() },
);
