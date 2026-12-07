import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDataStoreSchema, type EventDataStore } from "./event-data-store.js";

export type ListEventDataStoresResponse = {
  /** Contains information about event data stores in the account, in the current Region. */
  eventDataStores?: EventDataStore[];
  /** A token you can use to get the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventDataStoresResponseSchema: Schema<ListEventDataStoresResponse> =
  s.object<ListEventDataStoresResponse>(
    {
      eventDataStores: s.optional(s.array(s.lazy(() => eventDataStoreSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventDataStores: "EventDataStores",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
