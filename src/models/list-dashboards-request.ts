import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeListDashboardsRequestSchema,
  type TypeListDashboardsRequest,
} from "./type-list-dashboards-request.js";

export type ListDashboardsRequest = {
  /** Specify a name prefix to filter on. */
  namePrefix?: string;
  /** Specify a dashboard type to filter on: CUSTOM or MANAGED. */
  type?: TypeListDashboardsRequest;
  /** A token you can use to get the next page of dashboard results. */
  nextToken?: string;
  /** The maximum number of dashboards to display on a single page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsRequestSchema: Schema<ListDashboardsRequest> = s.object<ListDashboardsRequest>(
  {
    namePrefix: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeListDashboardsRequestSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      namePrefix: "NamePrefix",
      type: "Type",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
