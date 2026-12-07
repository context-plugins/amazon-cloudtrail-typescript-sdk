import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import {
  insightTypeVariantYaqqdqSchema,
  type InsightTypeVariantYaqqdq,
} from "./insight-type-variant-yaqqdq.js";

export type ListInsightsMetricDataRequest = {
  /**
   * The Amazon Resource Name(ARN) or name of the trail for which you want to retrieve Insights
   * metrics data. This parameter should only be provided to fetch Insights metrics data generated
   * on trails logging data events. This parameter is not required for Insights metric data
   * generated on trails logging management events.
   */
  trailName?: string;
  /**
   * The Amazon Web Services service to which the request was made, such as iam.amazonaws.com or
   * s3.amazonaws.com.
   */
  eventSource: string;
  /**
   * The name of the event, typically the Amazon Web Services API on which unusual levels of
   * activity were recorded.
   */
  eventName: string;
  /**
   * The type of CloudTrail Insights event, which is either ApiCallRateInsight or
   * ApiErrorRateInsight. The ApiCallRateInsight Insights type analyzes write-only management API
   * calls that are aggregated per minute against a baseline API call volume. The
   * ApiErrorRateInsight Insights type analyzes management API calls that result in error codes.
   */
  insightType: InsightTypeVariantYaqqdq;
  /**
   * Conditionally required if the InsightType parameter is set to ApiErrorRateInsight. If returning
   * metrics for the ApiErrorRateInsight Insights type, this is the error to retrieve data for. For
   * example, AccessDenied.
   */
  errorCode?: string;
  /**
   * Specifies, in UTC, the start time for time-series data. The value specified is inclusive;
   * results include data points with the specified time stamp. The default is 90 days before the
   * time of request.
   */
  startTime?: Date;
  /**
   * Specifies, in UTC, the end time for time-series data. The value specified is exclusive; results
   * include data points up to the specified time stamp. The default is the time of request.
   */
  endTime?: Date;
  /**
   * Granularity of data to retrieve, in seconds. Valid values are 60, 300, and 3600. If you specify
   * any other value, you will get an error. The default is 3600 seconds.
   */
  period?: number;
  /**
   * Type of data points to return. Valid values are NonZeroData and FillWithZeros. The default is
   * NonZeroData.
   */
  dataType?: DataType;
  /**
   * The maximum number of data points to return. Valid values are integers from 1 to 21600. The
   * default value is 21600.
   */
  maxResults?: number;
  /**
   * Returned if all datapoints can't be returned in a single call. For example, due to reaching
   * MaxResults. Add this parameter to the request to continue retrieving results starting from the
   * last evaluated point.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInsightsMetricDataRequestSchema: Schema<ListInsightsMetricDataRequest> =
  s.object<ListInsightsMetricDataRequest>(
    {
      trailName: s.optional(s.string()),
      eventSource: s.string(),
      eventName: s.string(),
      insightType: insightTypeVariantYaqqdqSchema,
      errorCode: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      period: s.optional(s.int()),
      dataType: s.optional(s.lazy(() => dataTypeSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trailName: "TrailName",
        eventSource: "EventSource",
        eventName: "EventName",
        insightType: "InsightType",
        errorCode: "ErrorCode",
        startTime: "StartTime",
        endTime: "EndTime",
        period: "Period",
        dataType: "DataType",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
