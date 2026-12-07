import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  federationStatusAwsCloudTrailOperationsApiSchema,
  type FederationStatusAwsCloudTrailOperationsApi,
} from "./federation-status-aws-cloud-trail-operations-api.js";

export type DisableFederationResponse = {
  /** The ARN of the event data store for which you disabled Lake query federation. */
  eventDataStoreArn?: string;
  /** The federation status. */
  federationStatus?: FederationStatusAwsCloudTrailOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFederationResponseSchema: Schema<DisableFederationResponse> =
  s.object<DisableFederationResponse>(
    {
      eventDataStoreArn: s.optional(s.string()),
      federationStatus: s.optional(s.lazy(() => federationStatusAwsCloudTrailOperationsApiSchema)),
      _keysMap: {
        eventDataStoreArn: "EventDataStoreArn",
        federationStatus: "FederationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
