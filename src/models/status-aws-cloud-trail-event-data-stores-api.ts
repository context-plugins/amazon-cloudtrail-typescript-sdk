import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of event data store creation. */
export const StatusAwsCloudTrailEventDataStoresApi = {
  Created: "CREATED",
  Enabled: "ENABLED",
  PendingDeletion: "PENDING_DELETION",
  StartingIngestion: "STARTING_INGESTION",
  StoppingIngestion: "STOPPING_INGESTION",
  StoppedIngestion: "STOPPED_INGESTION",
} as const;
export type StatusAwsCloudTrailEventDataStoresApi =
  | (typeof StatusAwsCloudTrailEventDataStoresApi)[keyof typeof StatusAwsCloudTrailEventDataStoresApi]
  | (string & {});

export const statusAwsCloudTrailEventDataStoresApiSchema: EnumSchema<StatusAwsCloudTrailEventDataStoresApi> =
  s.enumOf<StatusAwsCloudTrailEventDataStoresApi>(StatusAwsCloudTrailEventDataStoresApi);
