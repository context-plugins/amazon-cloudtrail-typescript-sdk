import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableFederationRequest = {
  /**
   * The ARN (or ID suffix of the ARN) of the event data store for which you want to enable Lake
   * query federation.
   */
  eventDataStore: string;
  /**
   * The ARN of the federation role to use for the event data store. Amazon Web Services services
   * like Lake Formation use this federation role to access data for the federated event data store.
   * The federation role must exist in your account and provide the required minimum permissions.
   */
  federationRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFederationRequestSchema: Schema<EnableFederationRequest> =
  s.object<EnableFederationRequest>(
    {
      eventDataStore: s.string(),
      federationRoleArn: s.string(),
      _keysMap: {
        eventDataStore: "EventDataStore",
        federationRoleArn: "FederationRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
