import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditEventSchema, type AuditEvent } from "./audit-event.js";

export type PutAuditEventsRequest = {
  /**
   * The JSON payload of events that you want to ingest. You can also point to the JSON event
   * payload in a file.
   */
  auditEvents: AuditEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAuditEventsRequestSchema: Schema<PutAuditEventsRequest> = s.object<PutAuditEventsRequest>(
  {
    auditEvents: s.array(s.lazy(() => auditEventSchema)),
  },
  { additionalProperties: s.json() },
);
