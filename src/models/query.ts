import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryStatusQuerySchema, type QueryStatusQuery } from "./query-status-query.js";

export type Query = {
  /** The ID of a query. */
  queryId?: string;
  /**
   * The status of the query. This can be QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or
   * CANCELLED.
   */
  queryStatus?: QueryStatusQuery;
  /** The creation time of a query. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const querySchema: Schema<Query> = s.object<Query>(
  {
    queryId: s.optional(s.string()),
    queryStatus: s.optional(s.lazy(() => queryStatusQuerySchema)),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      queryId: "QueryId",
      queryStatus: "QueryStatus",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
