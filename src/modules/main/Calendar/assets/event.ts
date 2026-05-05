import { EventInput } from "@fullcalendar/core";

export interface ExtendedEventInput extends EventInput {
  documentNo?: string;
  source?: string;
  sourceId?: number;
  date?: string;
  timeIn?: string;
  timeOut?: string;
  calendarDate?: string;
  isRestDay?: boolean;
}
