import { useQuery } from "@tanstack/react-query";
import { CalendarInterface, TeamCalendarByDate } from "../assets/types";
import apiService from "@/services/http";
import dayjs from "dayjs";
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

export const sourceColors: Record<string, { border: string; text: string; background: string }> = {
  DEFAULT: { border: "#FFF9C4", text: "#6d6d6d", background: "#FFF9C4" },
  WS: { border: "#DAD9FF", text: "#6D6D6D", background: "#DAD9FF" },
  ML: { border: "#C8E6C9", text: "#6D6D6D", background: "#C8E6C9" },
  OFF: { border: "#F3ECFA", text: "#6D6D6D", background: "#F3ECFA" },
  OT: { border: "#F0F8FE", text: "#6D6D6D", background: "#F0F8FE" },
  COS: { border: "#FFD8B3", text: "#6D6D6D", background: "#FFD8B3" },
  LV: { border: "#FFB3E6", text: "#6D6D6D", background: "#FFB3E6" },
  OB: { border: "#E6CCFF", text: "#6D6D6D", background: "#E6CCFF" },
  CTO: { border: "#F6ECE0", text: "#6D6D6D", background: "#F6ECE0" },
  ETR: { border: "#C8E6C9", text: "#6D6D6D", background: "#C8E6C9" },
  HOL: { border: "#FFC4C4", text: "#6D6D6D", background: "#FFC4C4" },
};
export const sourceLeaves: Record<string, string> = {
  VL: "Vacation Leave",
  SL: "Sick Leave",
  SPL: "Single Parent Leave",
  BDL: "Birthday Leave",
  LWP: "Leave Without Pay",
  CTO: "Compensatory Time Off",
  BL: "Bereavement Leave",
  ML: "Maternity Leave",
  EL: "Emergency Leave",
  PL: "Paternity Leave",
  MC: "Magna Carta Leave",
  SAL: "SSS Alocation Leave",
  SIL: "Service Incentive Leave",
};

export const sourceFilings: Record<string, string> = {
  OB: "Official Business",
  OT: "Overtime",
  OFF: "Offset",
  ML: "Missed Log",
  DEFAULT: "DEFAULT",
  COS: "Change of Schedule",
  CTO: "Compensatory Time Off",
};

export const usePersonalCalendar = (dateOverride?: string, filters?: Record<string, boolean>) => {
  const filingFilters = Object.fromEntries(Object.entries(filters ?? {}).filter(([_, value]) => value === false));

  return useQuery<EventInput[]>({
    queryKey: ["calendar", "personal", dateOverride, filingFilters],
    queryFn: async () => {
      const date = dateOverride ?? dayjs().format("YYYYMMDD");
      const params = { Date: date };
      const result = await apiService.get<CalendarInterface>("/calendar/me", { params });

      let eventGuid = 0;
      const createEventId = () => String(eventGuid++);
      const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");

      const mappedEvents: EventInput[] = result.calendarDates.flatMap((data) => {
        const SYSTEM_SOURCES = ["LV", "OT", "OB", "CTO", "COS", "DEFAULT", "SA"];
        const isHoliday = (source: string) => source?.toLowerCase().includes("holiday");
        const leaveKeys = Object.keys(sourceLeaves).filter((key) => key !== "ML");
        const isLeave = (source: string) => {
          if (!source) return false;
          return leaveKeys.some((key) => source.toUpperCase().startsWith(key));
        };

        const holidayEntries = data.entries.filter(
          (entry) => entry.documentNo === "" && !["DEFAULT", "ETR"].includes(entry.source)
        );
        const leaveEntries = data.entries.filter((entry) => entry.documentNo?.toLowerCase().includes("lv"));
        const mlEntries = data.entries.filter(
          (entry) => entry.source === "ML" && (filters?.ML || entry.source !== "ML")
        );
        const etrEntries = data.entries.filter(
          (entry) =>
            !SYSTEM_SOURCES.includes(entry.source) && // exclude applications
            !isHoliday(entry.source) && // exclude all holidays
            !isLeave(entry.source) // exclude all type of leaves
        );
        const otherEntries = data.entries.filter((entry) => entry.source !== "ML" && entry.source != "ETR");
        // Missed Log Events
        let mlEvent: EventInput[] = [];
        if (mlEntries.length > 0 && filters?.ML) {
          const sorted = [...mlEntries].sort(
            (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
          );
          const first = sorted[0];
          const last = sorted[sorted.length - 1];
          const colors = sourceColors["ML"] || sourceColors["DEFAULT"];

          mlEvent.push({
            id: createEventId(),
            title: `${formatTime(first.dateTimeRange.dateFrom)} - ${formatTime(last.dateTimeRange.dateFrom)}`,
            start: first.dateTimeRange.dateFrom,
            end: last.dateTimeRange.dateFrom,
            allDay: false,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: `${first.documentNo} → ${last.documentNo}`,
            source: "ML",
            sourceId: first.sourceId,
            date: first.dateTimeRange.dateFrom,
            timeIn: first.dateTimeRange.dateFrom,
            timeOut: last.dateTimeRange.dateFrom,
          });
        }

        // Time Record Events
        let etrEvent: EventInput[] = [];
        if (etrEntries.length > 0 && filters?.ETR) {
          const sorted = [...etrEntries].sort(
            (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
          );
          const first = sorted[0];
          const last = sorted[sorted.length - 1];
          const colors = sourceColors["ETR"] || sourceColors["DEFAULT"];

          etrEvent.push({
            id: createEventId(),
            title: `${formatTime(first.dateTimeRange.dateFrom)} - ${formatTime(last.dateTimeRange.dateFrom)}`,
            start: first.dateTimeRange.dateFrom,
            end: last.dateTimeRange.dateFrom,
            allDay: false,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: `${first.documentNo} → ${last.documentNo}`,
            source: "ETR",
            sourceId: first.sourceId,
            date: first.dateTimeRange.dateFrom,
            timeIn: first.dateTimeRange.dateFrom,
            timeOut: last.dateTimeRange.dateFrom,
            calendarDates: data.date,
          });
        }

        let holidayEvent: EventInput[] = [];
        if (holidayEntries.length > 0 && filters?.HD) {
          holidayEvent = holidayEntries.map((entry) => {
            const colors = sourceColors["HOL"];

            const title = entry.source.includes("-") ? entry.source.split("-")[1].trim() : entry.source;

            return {
              id: createEventId(),
              title: title,
              start: data.date,
              end: data.date,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "HOLIDAY",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDates: data.date,
            };
          });
        }

        // Leave Events
        let leaveEvent: ExtendedEventInput[] = [];
        if (leaveEntries.length > 0 && filters?.LV) {
          leaveEvent = leaveEntries.map((entry) => {
            const colors = sourceColors["LV"] || sourceColors["DEFAULT"];

            const getLeaveOption = (source: string) => {
              const code = source.split("-")[0].trim();

              switch (code) {
                case "1":
                  return "1st Half";
                case "2":
                  return "2nd Half";
                case "W":
                  return "Whole Day";
                default:
                  return "";
              }
            };
            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;
            const leaveOption = getLeaveOption(entry.source.split("-")[1].trim());

            return {
              id: createEventId(),
              title: `${sourceLeaves[title]} - ${leaveOption}`,
              start: data.date,
              end: entry.dateTimeRange.dateTo,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "LV",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // All Events
        const filteredOther = otherEntries
          .filter((entry) => {
            const restDayOk = filters?.RD || !entry.isRestDay;
            const shiftOk = filters?.WS || entry.source !== "DEFAULT" || entry.isRestDay;
            const otOk = filters?.OT || entry.source !== "OT";
            const obOk = filters?.OB || entry.source !== "OB";
            const lvOk = filters?.LV || entry.source !== "BDL-LO001";
            const ctoOk = filters?.cto || entry.source !== "CTO";
            const cosOk = filters?.COS || entry.source !== "COS";
            // const offOk = filters?.OFF || entry.source !== "OFF";

            return restDayOk && shiftOk && otOk && ctoOk && obOk && lvOk && cosOk;
          })
          .map((entry) => {
            const colors = entry.isRestDay
              ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" }
              : sourceColors[entry.source] || sourceColors["DEFAULT"];

            return {
              id: createEventId(),
              title: entry.isRestDay
                ? "Rest Day"
                : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
              start: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateFrom,
              end: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateTo,
              allDay: entry.source === "DEFAULT",
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: entry.documentNo === "" ? entry.source : entry.source,
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDates: data.date,
            };
          });

        return [...mlEvent, ...etrEvent, ...holidayEvent, ...leaveEvent, ...filteredOther];
      });
      return mappedEvents;
    },
    enabled: !!dateOverride,
  });
};

export const usePersonalCalendarByDate = (dateOverride?: string) => {
  return useQuery<ExtendedEventInput[]>({
    queryKey: ["calendar", "personal_by_date", dateOverride],
    queryFn: async () => {
      const date = dateOverride ?? dayjs().format("YYYYMMDD");
      const params = { Date: date };
      const result = await apiService.get<CalendarInterface>("/calendar/me", { params });

      let eventGuid = 0;
      const createEventId = () => String(eventGuid++);
      const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");

      const mappedEvents: ExtendedEventInput[] = result.calendarDates.flatMap((data) => {
        const holidayEntries = data.entries.filter((entry) => entry.source?.toLowerCase().trim().includes("holiday"));
        const leaveEntries = data.entries.filter((entry) => entry.documentNo?.toLowerCase().includes("lv"));
        const mlEntries = data.entries.filter((entry) => entry.source.includes("ML-"));
        const workSchedule = data.entries.filter((entry) => entry.source === "SA");
        const logsEntries = data.entries.filter((entry) => entry.source === "FILO");
        const ctoEntries = data.entries.filter((entry) => {
          const sourceType = entry.source?.split("-")[0]?.trim();
          return sourceType === "CTO";
        });

        const otherEntries = data.entries.filter(
          (entry) =>
            !entry.source.includes("ML-") &&
            entry.source != "ETR" &&
            !entry.source.includes("Machine") &&
            entry.source != "SA" &&
            entry.source != "FILO"
        );

        // Missed Log Events
        let mlEvent: ExtendedEventInput[] = [];
        if (mlEntries.length > 0) {
          mlEvent = mlEntries.map((entry) => {
            const colors = sourceColors["ML"];
            const getLogType = (source: string) => {
              const code = source.split("-")[0].trim();

              switch (code) {
                case "1":
                  return "Time In";
                case "2":
                  return "Time Out";
                default:
                  return "";
              }
            };

            const logType = getLogType(entry.source.split("-")[1].trim());

            return {
              id: createEventId(),
              title: `${formatTime(entry.dateTimeRange.dateFrom)} - ${logType}`,
              start: entry.dateTimeRange.dateFrom,
              allDay: false,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "Missed Log",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Time Record Events
        // let etrEvent: ExtendedEventInput[] = [];
        // if (etrEntries.length > 0) {
        //   const sorted = [...etrEntries].sort(
        //     (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
        //   );
        //   const first = sorted[0];
        //   const last = sorted[sorted.length - 1];
        //   const colors = sourceColors["ETR"] || sourceColors["DEFAULT"];

        //   etrEvent.push({
        //     id: createEventId(),
        //     title: `${formatTime(first.dateTimeRange.dateFrom)} - ${formatTime(last.dateTimeRange.dateFrom)}`,
        //     start: first.dateTimeRange.dateFrom,
        //     end: last.dateTimeRange.dateFrom,
        //     allDay: false,
        //     borderColor: colors.border,
        //     textColor: colors.text,
        //     backgroundColor: colors.background,
        //     documentNo: `${first.documentNo} → ${last.documentNo}`,
        //     source: "ETR",
        //     sourceId: first.sourceId,
        //     date: first.dateTimeRange.dateFrom,
        //     timeIn: first.dateTimeRange.dateFrom,
        //     timeOut: last.dateTimeRange.dateFrom,
        //     calendarDate: data.date,
        //   });
        // }
        let logsEvent: ExtendedEventInput[] = [];
        if (logsEntries.length > 0) {
          logsEvent = logsEntries.map((entry) => {
            const colors = sourceColors["ETR"];

            return {
              id: createEventId(),
              title: `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)} `,
              start: entry.dateTimeRange.dateFrom,
              end: entry.dateTimeRange.dateTo,
              allDay: false,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "ETR",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Holiday Events
        let holidayEvent: ExtendedEventInput[] = [];
        if (holidayEntries.length > 0) {
          holidayEvent = holidayEntries.map((entry) => {
            const colors = sourceColors["HOL"] || sourceColors["DEFAULT"];

            const title = entry.source.includes(" - ") ? entry.source.split("-")[1].trim() : entry.source;
            const description = entry.source.includes(" - ") && entry.source.split(" - ")[0];

            return {
              id: createEventId(),
              title: title,
              description: description,
              start: data.date,
              end: data.date,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "Holiday",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Leave Events
        let leaveEvent: ExtendedEventInput[] = [];
        if (leaveEntries.length > 0) {
          leaveEvent = leaveEntries.map((entry) => {
            const colors = sourceColors["LV"] || sourceColors["DEFAULT"];
            const getLeaveOption = (source: string) => {
              const code = source.split("-")[0].trim();

              switch (code) {
                case "1":
                  return "1st Half";
                case "2":
                  return "2nd Half";
                case "W":
                  return "Whole Day";
                default:
                  return "";
              }
            };
            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;
            const leaveOption = getLeaveOption(entry.source.split("-")[1].trim());

            return {
              id: createEventId(),
              title: `${sourceLeaves[title]} - ${leaveOption}`,
              start: data.date,
              end: entry.dateTimeRange.dateTo,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: sourceLeaves[title],
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // CTO Event
        let ctoEvent: ExtendedEventInput[] = [];
        if (ctoEntries.length > 0) {
          ctoEvent = ctoEntries.map((entry) => {
            const colors = sourceColors["CTO"] || sourceColors["DEFAULT"];
            const getLeaveOption = (source: string) => {
              const code = source.split("-")[0].trim();

              switch (code) {
                case "1":
                  return "1st Half";
                case "2":
                  return "2nd Half";
                case "W":
                  return "Whole Day";
                default:
                  return "";
              }
            };
            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;
            const leaveOption = getLeaveOption(entry.source.split("-")[1].trim());
            return {
              id: createEventId(),
              title: `${sourceLeaves[title]} - ${leaveOption}`,
              start: data.date,
              end: entry.dateTimeRange.dateTo,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: sourceFilings[entry.source.split("-")[0].trim()],
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Work Schedule
        let workScheduleEvent: ExtendedEventInput[] = [];
        if (workSchedule.length > 0) {
          workScheduleEvent = workSchedule.map((entry) => {
            const colors = sourceColors["WS"];

            return {
              id: createEventId(),
              title: entry.isRestDay
                ? `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)} RD`
                : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
              start: entry.dateTimeRange.dateFrom,
              end: entry.dateTimeRange.dateTo,
              allDay: false,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "Work Schedule",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        const filteredOther = otherEntries.map((entry) => {
          const colors = entry.isRestDay
            ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" }
            : sourceColors[entry.source] || sourceColors["DEFAULT"];

          return {
            id: createEventId(),
            title: entry.isRestDay
              ? `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`
              : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateFrom,
            end: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateTo,
            allDay: entry.source === "DEFAULT",
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: sourceFilings[entry.source],
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDate: data.date,
            isRestDay: entry.isRestDay,
          };
        });

        return [
          ...mlEvent,
          ...ctoEvent,
          ...logsEvent,
          ...holidayEvent,
          ...leaveEvent,
          ...filteredOther,
          ...workScheduleEvent,
        ];
      });
      return mappedEvents;
    },
    enabled: dateOverride != "Invalid Date",
  });
};

export const useTeamCalendar = (
  teamId?: number,
  requestData?: Record<string, any>,
  filters?: Record<string, boolean>
) => {
  const filingFilters = Object.fromEntries(Object.entries(filters ?? {}).filter(([_, value]) => value === false));

  return useQuery<ExtendedEventInput[]>({
    queryKey: ["calendar", "team", teamId, requestData, filingFilters],
    queryFn: async () => {
      const result = await apiService.post<CalendarInterface>(
        `/calendar/my-team/members/${teamId}/calendar`,
        requestData
      );
      let eventGuid = 0;
      const createEventId = () => String(eventGuid++);
      const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");

      const mappedEvents: ExtendedEventInput[] = result.calendarDates.flatMap((data) => {
        // Split Each Events that has different details
        const holidayEntries = data.entries.filter((entry) => entry.source?.toLowerCase().trim().includes("holiday"));
        const leaveEntries = data.entries.filter((entry) => entry.documentNo?.toLowerCase().includes("lv"));
        const mlEntries = data.entries.filter(
          (entry) => entry.source === "ML" && (filters?.ML || entry.source !== "ML")
        );
        const etrEntries = data.entries.filter((entry) => entry.source === "ETR");
        const otherEntries = data.entries.filter((entry) => entry.source !== "ML" && entry.source != "ETR");

        // Missed Log Events
        let mlEvent: ExtendedEventInput[] = [];
        if (mlEntries.length > 0 && filters?.ML) {
          const sorted = [...mlEntries].sort(
            (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
          );
          const first = sorted[0];
          const last = sorted[sorted.length - 1];
          const colors = sourceColors["ML"] || sourceColors["DEFAULT"];

          mlEvent.push({
            id: createEventId(),
            title: `${formatTime(first.dateTimeRange.dateFrom)} - ${formatTime(last.dateTimeRange.dateFrom)}`,
            start: first.dateTimeRange.dateFrom,
            end: last.dateTimeRange.dateFrom,
            allDay: false,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: `${first.documentNo} → ${last.documentNo}`,
            source: "ML",
            sourceId: first.sourceId,
            date: first.dateTimeRange.dateFrom,
            timeIn: first.dateTimeRange.dateFrom,
            timeOut: last.dateTimeRange.dateFrom,
          });
        }

        // Time Record Events
        let etrEvent: ExtendedEventInput[] = [];
        if (etrEntries.length > 0 && filters?.ETR) {
          const sorted = [...etrEntries].sort(
            (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
          );
          const first = sorted[0];
          const last = sorted[sorted.length - 1];
          const colors = sourceColors["ETR"] || sourceColors["DEFAULT"];

          etrEvent.push({
            id: createEventId(),
            title: `${formatTime(first.dateTimeRange.dateFrom)} - ${formatTime(last.dateTimeRange.dateFrom)}`,
            start: first.dateTimeRange.dateFrom,
            end: last.dateTimeRange.dateFrom,
            allDay: false,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: `${first.documentNo} → ${last.documentNo}`,
            source: "ETR",
            sourceId: first.sourceId,
            date: first.dateTimeRange.dateFrom,
            timeIn: first.dateTimeRange.dateFrom,
            timeOut: last.dateTimeRange.dateFrom,
            calendarDate: data.date,
          });
        }

        // Holiday Events
        let holidayEvent: ExtendedEventInput[] = [];
        if (holidayEntries.length > 0 && filters?.HD) {
          holidayEvent = holidayEntries.map((entry) => {
            const colors = sourceColors["HOL"] || sourceColors["DEFAULT"];

            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;

            return {
              id: createEventId(),
              title: title,
              start: entry.dateTimeRange.dateFrom,
              end: entry.dateTimeRange.dateTo,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "HOLIDAY",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Leave Events
        let leaveEvent: ExtendedEventInput[] = [];
        if (leaveEntries.length > 0 && filters?.LV) {
          leaveEvent = leaveEntries.map((entry) => {
            const colors = sourceColors["LV"] || sourceColors["DEFAULT"];

            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;

            return {
              id: createEventId(),
              title: sourceLeaves[title],
              start: data.date,
              end: entry.dateTimeRange.dateTo,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: sourceLeaves[title],
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // All Events
        const filteredOther = otherEntries
          .filter((entry) => {
            const restDayOk = filters?.RD || !entry.isRestDay;
            const shiftOk = filters?.WS || entry.source !== "DEFAULT" || entry.isRestDay;
            const otOk = filters?.OT || entry.source !== "OT";
            const obOk = filters?.OB || entry.source !== "OB";
            const lvOk = filters?.LV || entry.source !== "BDL-LO001";
            const ctoOk = filters?.cto || entry.source !== "CTO";
            const holidayOk = filters?.HD || entry.source !== "HOLIDAY";
            const cosOk = filters?.COS || entry.source !== "COS";
            const offOk = filters?.OFF || entry.source !== "OFF";

            return restDayOk && shiftOk && holidayOk && otOk && ctoOk && obOk && lvOk && cosOk && offOk;
          })
          .map((entry) => {
            const colors = entry.isRestDay
              ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" }
              : sourceColors[entry.source] || sourceColors["DEFAULT"];

            return {
              id: createEventId(),
              title: entry.isRestDay
                ? "Rest Day"
                : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
              start: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateFrom,
              end: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateTo,
              allDay: entry.source === "DEFAULT",
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: sourceFilings[entry.source],
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
              isRestDay: entry.isRestDay,
            };
          });

        return [...mlEvent, ...etrEvent, ...holidayEvent, ...leaveEvent, ...filteredOther];
      });

      return mappedEvents;
    },
    enabled: teamId != 0,
  });
};

export const useTeamCalendarByDate = (teamId?: number, requestData?: Record<string, any>) => {
  return useQuery<ExtendedEventInput[]>({
    queryKey: ["calendar", "team_by_date", teamId, requestData],
    queryFn: async () => {
      const result = await apiService.post<CalendarInterface>(
        `/calendar/my-team/members/${teamId}/calendar`,
        requestData
      );
      let eventGuid = 0;
      const createEventId = () => String(eventGuid++);
      const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");

      const mappedEvents: ExtendedEventInput[] = result.calendarDates.flatMap((data) => {
        // split ML and non-ML
        const holidayEntries = data.entries.filter((entry) => entry.source?.toLowerCase().trim().includes("holiday"));
        const leaveEntries = data.entries.filter((entry) => entry.documentNo?.toLowerCase().includes("lv"));
        const mlEntries = data.entries.filter((entry) => entry.source === "ML");
        const etrEntries = data.entries.filter((entry) => entry.source === "ETR");
        const otherEntries = data.entries.filter((entry) => entry.source !== "ML" && entry.source != "ETR");

        // Missed Log Events
        let mlEvent: ExtendedEventInput[] = [];
        if (mlEntries.length > 0) {
          mlEvent = mlEntries.map((entry) => {
            const colors = sourceColors["ML"];

            return {
              id: createEventId(),
              title: "Missed Log",
              start: entry.dateTimeRange.dateFrom,
              end: entry.dateTimeRange.dateFrom,
              allDay: false,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "Missed Log",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Time Record Events
        let etrEvent: ExtendedEventInput[] = [];
        if (etrEntries.length > 0) {
          const sorted = [...etrEntries].sort(
            (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
          );
          const first = sorted[0];
          const last = sorted[sorted.length - 1];
          const colors = sourceColors["ETR"] || sourceColors["DEFAULT"];

          etrEvent.push({
            id: createEventId(),
            title: `${formatTime(first.dateTimeRange.dateFrom)} - ${formatTime(last.dateTimeRange.dateFrom)}`,
            start: first.dateTimeRange.dateFrom,
            end: last.dateTimeRange.dateFrom,
            allDay: false,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: `${first.documentNo} → ${last.documentNo}`,
            source: "ETR",
            sourceId: first.sourceId,
            date: first.dateTimeRange.dateFrom,
            timeIn: first.dateTimeRange.dateFrom,
            timeOut: last.dateTimeRange.dateFrom,
            calendarDate: data.date,
          });
        }

        // Holiday Events
        let holidayEvent: ExtendedEventInput[] = [];
        if (holidayEntries.length > 0) {
          holidayEvent = holidayEntries.map((entry) => {
            const colors = sourceColors["HOL"] || sourceColors["DEFAULT"];

            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;

            return {
              id: createEventId(),
              title: title,
              start: entry.dateTimeRange.dateFrom,
              end: entry.dateTimeRange.dateTo,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: "HOLIDAY",
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // Leave Events
        let leaveEvent: ExtendedEventInput[] = [];
        if (leaveEntries.length > 0) {
          leaveEvent = leaveEntries.map((entry) => {
            const colors = sourceColors["LV"] || sourceColors["DEFAULT"];

            const title = entry.source.includes("-") ? entry.source.split("-")[0].trim() : entry.source;

            return {
              id: createEventId(),
              title: sourceLeaves[title],
              start: data.date,
              end: entry.dateTimeRange.dateTo,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: sourceLeaves[title],
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDate: data.date,
            };
          });
        }

        // All Events
        const filteredOther = otherEntries.map((entry) => {
          const colors = entry.isRestDay
            ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" }
            : sourceColors[entry.source] || sourceColors["DEFAULT"];

          return {
            id: createEventId(),
            title: entry.isRestDay
              ? "Rest Day"
              : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateFrom,
            end: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateTo,
            allDay: entry.source === "DEFAULT",
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: sourceFilings[entry.source],
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDate: data.date,
            isRestDay: entry.isRestDay,
          };
        });

        return [...mlEvent, ...etrEvent, ...holidayEvent, ...leaveEvent, ...filteredOther];
      });

      return mappedEvents;
    },
    enabled: teamId != 0,
  });
};

export const useTeamCalendarByDates = (teamId?: number, requestData?: Record<string, any>) => {
  return useQuery<TeamCalendarByDate>({
    queryKey: ["calendar", "team_by_dates", teamId, requestData],
    queryFn: async () => {
      const result = await apiService.post<TeamCalendarByDate>(`/calendar/my-team/members/${teamId}`, requestData);
      return result;
    },

    enabled: teamId != 0,
  });
};
