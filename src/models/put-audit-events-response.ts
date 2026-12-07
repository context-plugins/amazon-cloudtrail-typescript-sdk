import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditEventResultEntrySchema, type AuditEventResultEntry } from "./audit-event-result-entry.js";
import { resultErrorEntrySchema, type ResultErrorEntry } from "./result-error-entry.js";

export type PutAuditEventsResponse = {
  /** Lists events in the provided event payload that were successfully ingested into CloudTrail. */
  successful: AuditEventResultEntry[];
  /**
   * Lists events in the provided event payload that could not be ingested into CloudTrail, and
   * includes the error code and error message returned for events that could not be ingested.
   */
  failed: ResultErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAuditEventsResponseSchema: Schema<PutAuditEventsResponse> = s.object<PutAuditEventsResponse>(
  {
    successful: s.array(s.lazy(() => auditEventResultEntrySchema)),
    failed: s.array(s.lazy(() => resultErrorEntrySchema)),
  },
  { additionalProperties: s.json() },
);
