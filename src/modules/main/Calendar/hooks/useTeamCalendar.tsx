import { useCallback, useEffect, useState } from "react";
import { CalendarInterface } from "../assets/types";
import apiService from "@/services/http";
import dayjs from "dayjs";
import { EventInput } from "@fullcalendar/core";
import { useCalendarStore } from "../store/store";
import { useTeamStore } from "../store/team";

export const useFetchTeamCalendar = () => {
  const [rawTeamCalendar, setRawTeamCalendar] = useState<CalendarInterface | null>(null);

  const { teamCalendarEvents, setTeamCalendarEvents, setLoading } = useCalendarStore();
  const { isRestDayShow, isShiftShow, isMLShow, isLVShow, isOTShow, isOBShow, isCTOShow, isCOSShow, isHolidayShow } = useTeamStore();

  const fetchTeamMemberCalendar = useCallback(
    async (teamId?: number, requestData?: Record<string, any>) => {
      try {
        setLoading(true);
        const response = await apiService.post<CalendarInterface>(`/calendar/my-team/members/${teamId}/calendar`, requestData);
        setRawTeamCalendar(response);
      } catch (error) {
        console.error("Failed to fetch calendar:", error);
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  useEffect(() => {
    if (!rawTeamCalendar?.calendarDates) {
      setTeamCalendarEvents([]);
      return;
    }

    let eventGuid = 0;
    const createEventId = () => String(eventGuid++);
    const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");

    const sourceColors: Record<string, { border: string; text: string; background: string }> = {
      DEFAULT: { border: "#FFD880", text: "#ED8028", background: "#FFF2E6" },
      ML: { border: "#FF4B34", text: "#FF4B34", background: "#FFE6E3" },
      OFF: { border: "#B9A1D9", text: "#B57EDC", background: "#F3ECFA" },
      OT: { border: "#B7DAF4", text: "#559CDA", background: "#F0F8FE" },
      COS: { border: "#FFD8A3", text: "#FFA11F", background: "#FFF4E5" },
      LV: { border: "#FAC3E4", text: "#FE7FC9", background: "#FFF0F8" },
      OB: { border: "#B9A1D9", text: "#B57EDC", background: "#F3ECFA" },
      CTO: { border: "#DEB99B", text: "#7B5446", background: "#F6ECE0" },
    };

    const mappedEvents: EventInput[] = rawTeamCalendar.calendarDates.flatMap((data) => {
      const mlEntries = data.entries.filter((entry) => entry.source === "ML" && (isMLShow || entry.source !== "ML"));
      const otherEntries = data.entries.filter((entry) => entry.source !== "ML");

      let mlEvent: EventInput[] = [];
      if (mlEntries.length > 0) {
        const sorted = [...mlEntries].sort((a, b) => new Date(a.dateTimeRange.dateFrom).getTime() - new Date(b.dateTimeRange.dateFrom).getTime());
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

      const filteredOther = otherEntries
        .filter((entry) => {
          const restDayOk = isRestDayShow || !entry.isRestDay;
          const shiftOk = isShiftShow || entry.source !== "DEFAULT" || entry.isRestDay;
          const mlOk = isMLShow || entry.source !== "ML";
          const otOk = isOTShow || entry.source !== "OT";
          const obOk = isOBShow || entry.source !== "OB";
          const lvOk = isLVShow || entry.source !== "BDL-LO001";
          const ctoOk = isCTOShow || entry.source !== "CTO";
          const holidayOk = isHolidayShow || entry.source !== "HOLIDAY";
          //   const offOk = isOFFShow || entry.source !== "OFF";
          //   const cosOk = isCOSShow || entry.source !== "COS";
          return restDayOk && shiftOk && mlOk && holidayOk && otOk && ctoOk && obOk && lvOk;
        })
        .map((entry) => {
          const colors = entry.isRestDay ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" } : sourceColors[entry.source] || sourceColors["DEFAULT"];

          return {
            id: createEventId(),
            title: entry.isRestDay ? "Rest Day" : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateFrom,
            end: entry.source === "DEFAULT" ? data.date : entry.dateTimeRange.dateTo,
            allDay: entry.source === "DEFAULT",
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: entry.source,
            sourceId: entry.sourceId,
            date: entry.dateTimeRange.dateFrom,
          };
        });

      return [...mlEvent, ...filteredOther];
    }); 

    setTeamCalendarEvents(mappedEvents);
  }, [rawTeamCalendar, isRestDayShow, isShiftShow, isMLShow, isLVShow, isOTShow, isOBShow, isCTOShow, isHolidayShow, isCOSShow, setTeamCalendarEvents]);

  return { teamCalendarEvents, fetchTeamMemberCalendar };
};
