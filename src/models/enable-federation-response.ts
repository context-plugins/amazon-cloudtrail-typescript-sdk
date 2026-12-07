import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  federationStatusAwsCloudTrailOperationsApiSchema,
  type FederationStatusAwsCloudTrailOperationsApi,
} from "./federation-status-aws-cloud-trail-operations-api.js";

export type EnableFederationResponse = {
  /** The ARN of the event data store for which you enabled Lake query federation. */
  eventDataStoreArn?: string;
  /** The federation status. */
  federationStatus?: FederationStatusAwsCloudTrailOperationsApi;
  /** The ARN of the federation role. */
  federationRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFederationResponseSchema: Schema<EnableFederationResponse> =
  s.object<EnableFederationResponse>(
    {
      eventDataStoreArn: s.optional(s.string()),
      federationStatus: s.optional(s.lazy(() => federationStatusAwsCloudTrailOperationsApiSchema)),
      federationRoleArn: s.optional(s.string()),
      _keysMap: {
        eventDataStoreArn: "EventDataStoreArn",
        federationStatus: "FederationStatus",
        federationRoleArn: "FederationRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
