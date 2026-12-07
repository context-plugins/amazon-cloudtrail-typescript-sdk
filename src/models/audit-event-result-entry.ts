import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditEventResultEntry = {
  /** The original event ID from the source event. */
  id: string;
  /** The event ID assigned by CloudTrail. */
  eventId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditEventResultEntrySchema: Schema<AuditEventResultEntry> = s.object<AuditEventResultEntry>(
  {
    id: s.string(),
    eventId: s.string(),
    _keysMap: {
      eventId: "eventID",
    },
  },
  { additionalProperties: s.json() },
);
