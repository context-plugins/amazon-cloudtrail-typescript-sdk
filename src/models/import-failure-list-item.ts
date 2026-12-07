import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCloudTrailOperationsApiSchema,
  type StatusAwsCloudTrailOperationsApi,
} from "./status-aws-cloud-trail-operations-api.js";

export type ImportFailureListItem = {
  /** The location of the failure in the S3 bucket. */
  location?: string;
  /** The status of the import. */
  status?: StatusAwsCloudTrailOperationsApi;
  /** The type of import error. */
  errorType?: string;
  /** Provides the reason the import failed. */
  errorMessage?: string;
  /** When the import was last updated. */
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importFailureListItemSchema: Schema<ImportFailureListItem> = s.object<ImportFailureListItem>(
  {
    location: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCloudTrailOperationsApiSchema)),
    errorType: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.dateTime()),
    _keysMap: {
      location: "Location",
      status: "Status",
      errorType: "ErrorType",
      errorMessage: "ErrorMessage",
      lastUpdatedTime: "LastUpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);
