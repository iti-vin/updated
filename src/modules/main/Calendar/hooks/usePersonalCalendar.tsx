import { useState, useEffect, useCallback } from "react";
import dayjs from "dayjs";
import { EventInput } from "@fullcalendar/core";
import { useCalendarStore } from "../store/store";
import { CalendarInterface } from "../assets/types";
import apiService from "@/services/http";
import { usePersonalStore } from "../store/personal";
import { sourceFilings } from "./useFetching";
import { sourceColors } from "../constants/colors";
import { toTitleCase } from "@shared/utils/sharedUtils";

export const useFetchPersonalCalendar = () => {
  const [rawCalendar, setRawCalendar] = useState<CalendarInterface | null>(null);
  const [_, setRawCalendarByDate] = useState<CalendarInterface | null>(null);
  const { setLoading } = useCalendarStore();

  const {
    calendarEvents,
    setCalendarEvents,
    isRestDayShow,
    isShiftShow,
    isMLShow,
    isLVShow,
    isOTShow,
    isOBShow,
    isOFFShow,
    isCOSShow,
    isCTOShow,
    isHolidayShow,
  } = usePersonalStore();

  const fetchCalendar = useCallback(
    async (dateOverride?: string) => {
      try {
        setLoading(true);
        const date = dateOverride ?? dayjs().format("YYYYMMDD");
        const params = { Date: date };
        const response = await apiService.get<CalendarInterface>("/calendar/me", { params });

        setRawCalendar(response);
      } catch (error) {
        console.error("Failed to fetch calendar:", error);
      } finally {
      }
    },
    [setLoading]
  );

  useEffect(() => {
    if (!rawCalendar?.calendarDates) {
      setCalendarEvents([]);
      // setLoading(true);
      return;
    }

    setLoading(false);
    let eventGuid = 0;
    const createEventId = () => String(eventGuid++);
    const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");
    const mappedEvents: EventInput[] = rawCalendar.calendarDates.flatMap((data) => {
      const isHoliday = (source: string) => source?.toLowerCase().includes("holiday");

      const holidayEntries = data.entries.filter((entry) => isHoliday(entry.source));

      const leaveEntries = data.entries.filter((entry) => entry.documentNo?.toLowerCase().includes("lv"));

      const ctoEntries = data.entries.filter((entry) => {
        const sourceType = entry.source?.split("-")[0]?.trim();
        return sourceType === "CTO";
      });

      const obEntries = data.entries.filter((entry) => entry.source === "OB");

      const otEntries = data.entries.filter((entry) => entry.source === "OT");
      const etrEntries = data.entries.filter((entry) => entry.source === "FILO");

      const mlEntries = data.entries.filter((entry) => entry.source.includes("ML-"));

      const scheduleSources = ["SA", "DEFAULT", "COS"];
      const scheduleEntries = data.entries.filter((entry) => scheduleSources.includes(entry.source));

      // Work, Change and Default Schedule Events
      let schedEvent: EventInput[] = [];
      if (scheduleEntries.length > 0) {
        schedEvent = scheduleEntries
          .filter((entry) => {
            if (!isCOSShow && entry.source === "COS") return false;
            return true;
          })
          .map((entry) => {
            const checkSourceToSource = (source: string) => {
              if (source === "SA") {
                return "Work Schedule";
              } else if (source === "COS") {
                return "Change of Schedule";
              } else if (source === "DEFAULT") {
                return "Default Schedule";
              } else return "";
            };

            const colors =
              entry.source === "SA"
                ? sourceColors["WS"]
                : entry.source === "COS"
                  ? sourceColors["COS"]
                  : entry.source === "DEFAULT" && entry.isRestDay
                    ? { border: "#EBEBEB", text: "#6D6D6D", background: "#EBEBEB" }
                    : sourceColors["DEFAULT"];

            return {
              id: createEventId(),
              title: entry.isRestDay
                ? `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)} RD`
                : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
              start: data.date,
              allDay: true,
              borderColor: colors.border,
              textColor: colors.text,
              backgroundColor: colors.background,
              documentNo: entry.documentNo,
              source: checkSourceToSource(entry.source),
              sourceId: entry.sourceId,
              date: entry.dateTimeRange.dateFrom,
              calendarDates: data.date,
              priority: 1,
            };
          });
      }

      // Holiday Events
      let holidayEvent: EventInput[] = [];
      if (holidayEntries.length > 0 && isHolidayShow) {
        holidayEvent = holidayEntries.map((entry) => {
          const colors = sourceColors["HOL"] || sourceColors["DEFAULT"];

          const getHolidayTitle = (source: string) => {
            const separator = " - ";
            const index = source.lastIndexOf(separator);

            return index !== -1 ? source.slice(index + separator.length).trim() : source;
          };

          const title = entry.source.includes("-") ? getHolidayTitle(entry.source) : entry.source;

          return {
            id: createEventId(),
            title: toTitleCase(title),
            start: data.date,
            allDay: true,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: "HOLIDAY",
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDates: data.date,
            priority: 2,
          };
        });
      }

      // Missed Log Events
      let mlEvent: EventInput[] = [];
      if (mlEntries.length > 0) {
        mlEvent = mlEntries.map((entry) => {
          const colors = sourceColors["ML"] || sourceColors["DEFAULT"];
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
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: sourceFilings[entry.source],
            sourceId: entry.sourceId,
            calendarDate: data.date,
            isRestDay: entry.isRestDay,
            priority: 3.2,
          };
        });
      }
      // Official Business Log Events
      let obEvent: EventInput[] = [];
      if (obEntries.length > 0 && isOBShow) {
        const colors = sourceColors["OB"] || sourceColors["DEFAULT"];
        const sorted = [...obEntries].sort(
          (a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime()
        );

        const first = sorted[0];
        const last = sorted[sorted.length - 1];

        const start = first.dateTimeRange.dateFrom;
        const end = last.dateTimeRange.dateTo;
        obEvent = [
          {
            id: createEventId(),
            title: `${formatTime(start)} - ${formatTime(end)}`,
            start: start,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: sorted.map((e) => e.documentNo).join(", "),
            source: sourceFilings[first.source],
            sourceId: first.sourceId,
            date: start,
            calendarDate: data.date,
            isRestDay: first.isRestDay,
            priority: 3.3,
          },
        ];
      }
      // Logs Event
      let etrEvent: EventInput[] = [];
      if (etrEntries.length > 0) {
        etrEvent = etrEntries.map((entry) => {
          const colors = sourceColors["ETR"] || sourceColors["DEFAULT"];
          return {
            id: createEventId(),
            title: `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start: entry.dateTimeRange.dateFrom,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: sourceFilings[entry.source],
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDate: data.date,
            isRestDay: entry.isRestDay,
            priority: 3.1,
          };
        });
      }

      // Leave Events
      let leaveEvent: EventInput[] = [];
      if (leaveEntries.length > 0 && isLVShow) {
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

          const [titlePart, codePart] = entry.source.split("-").map((s) => s.trim());

          const title = titlePart;
          const leaveOption = getLeaveOption(codePart);
          return {
            id: `${createEventId()}`,
            title: `${title} - ${leaveOption}`,
            start: data.date,
            end: entry.dateTimeRange.dateTo,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: "LV",
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDate: data.date,
            priority: 4.1,
          };
        });
      }

      // CTO Event
      let ctoEvent: EventInput[] = [];
      if (ctoEntries.length > 0 && isCTOShow) {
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
          const leaveOption = getLeaveOption(entry.source.split("-")[1].trim());
          return {
            id: createEventId(),
            title: `CTO - ${leaveOption}`,
            start: data.date,
            end: entry.dateTimeRange.dateTo,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: "CTO",
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDate: data.date,
            priority: 4.2,
          };
        });
      }

      // Overtime Log Events
      let otEvent: EventInput[] = [];
      if (otEntries.length > 0 && isOTShow) {
        otEvent = otEntries.map((entry) => {
          const colors = sourceColors["OT"] || sourceColors["DEFAULT"];
          return {
            id: createEventId(),
            title: `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start: entry.dateTimeRange.dateFrom,
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: sourceFilings[entry.source],
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
            calendarDate: data.date,
            isRestDay: entry.isRestDay,
            priority: 5,
          };
        });
      }

      return [
        ...schedEvent,
        ...holidayEvent,
        ...obEvent,
        ...leaveEvent,
        ...mlEvent,
        ...ctoEvent,
        ...otEvent,
        ...etrEvent,
      ];
    });

    setCalendarEvents(mappedEvents);
  }, [
    rawCalendar,
    isRestDayShow,
    isHolidayShow,
    isMLShow,
    isOBShow,
    isOTShow,
    isShiftShow,
    isLVShow,
    isOFFShow,
    isCOSShow,
    isCTOShow,
  ]);

  const fetchCalendarByDate = useCallback(
    async (dateOverride?: string) => {
      try {
        setLoading(true);
        const date = dateOverride ?? dayjs().format("YYYYMMDD");
        const params = { Date: date };
        const response = await apiService.get<CalendarInterface>("/calendar/me", { params });

        setRawCalendarByDate(response);
      } catch (error) {
        console.error("Failed to fetch calendar:", error);
      } finally {
      }
    },
    [setLoading]
  );
  return { calendarEvents, fetchCalendar, fetchCalendarByDate };
};
