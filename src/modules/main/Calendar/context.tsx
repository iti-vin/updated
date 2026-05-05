/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import apiService from "@/services/http";
import dayjs from "dayjs";
import { EventInput } from "@fullcalendar/core";
import { CalendarInterface, TeamCalendarResponse } from "./assets/types";
import { Tab } from "@shared/assets/types/Global";
import { useCalendarStore } from "./store/store";

interface CalendarContextI {
  calendarTabs: Tab[];
  date: string;
  setDate: (date: string) => void;
  fetchCalendar: (date?: string) => Promise<any>;
  fetchTeamList: (date?: string) => Promise<any>;
  fetchTeamMemberCalendar: (teamId?: number, requestData?: Record<string, any>) => Promise<any>;
}

const calendarTabs: Tab[] = [
  { index: 0, path: "personal", label: "Personal" },
  { index: 1, path: "team", label: "Team" },
];

const CalendarContext = createContext<CalendarContextI>({} as CalendarContextI);

export const CalendarProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const [rawCalendar, setRawCalendar] = useState<CalendarInterface | null>(null);
  const [rawTeamCalendar, setRawTeamCalendar] = useState<CalendarInterface | null>(null);
  const {
    date,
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
    setDate,
    setCalendarEvents,
    setTeamCalendarEvents,
    setLoading,
    setTeamMembers,
  } = useCalendarStore();

  const fetchCalendar = useCallback(async (dateOverride?: string) => {
    try {
      setLoading(true);

      const date = dateOverride ?? dayjs().format("YYYYMMDD");
      const params = { Date: date };
      const response = await apiService.get<CalendarInterface>("/calendar/me", { params });

      setRawCalendar(response);
    } catch (error) {
      console.error("Failed to fetch calendar:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!rawCalendar?.calendarDates) {
      setCalendarEvents([]);
      return;
    }

    let eventGuid = 0;
    const createEventId = () => String(eventGuid++);
    const formatTime = (dateString: string) => dayjs(dateString).format("hh:mm A");

    const sourceColors: Record<string, { border: string; text: string; background: string }> = {
      DEFAULT: { border: "#F5EAA8", text: "#F2E127", background: "#FFFBE0" },
      ML: { border: "#FF4B34", text: "#FF4B34", background: "#FFE6E3" },
      OFF: { border: "#B9A1D9", text: "#B57EDC", background: "#F3ECFA" },
      OT: { border: "#B7DAF4", text: "#559CDA", background: "#F0F8FE" },
      COS: { border: "#FFD8A3", text: "#FFA11F", background: "#FFF4E5" },
      LV: { border: "#FAC3E4", text: "#FE7FC9", background: "#FFF0F8" },
      OB: { border: "#B9A1D9", text: "#B57EDC", background: "#F3ECFA" },
      CTO: { border: "#DEB99B", text: "#7B5446", background: "#F6ECE0" },
    };

    const mappedEvents: EventInput[] = rawCalendar.calendarDates.flatMap((data) =>
      data.entries
        .filter((entry) => {
          const restDayOk = isRestDayShow || !entry.isRestDay;
          const shiftOk = isShiftShow || entry.source != "DEFAULT" || entry.isRestDay;
          const mlOk = isMLShow || entry.source !== "ML";
          const otOk = isOTShow || entry.source !== "OT";
          const obOk = isOBShow || entry.source !== "OB";
          const lvOk = isLVShow || entry.source !== "BDL-LO001";
          const offOk = isOFFShow || entry.source !== "OFF";
          const cosOk = isCOSShow || entry.source !== "COS";
          const ctoOk = isCTOShow || entry.source !== "CTO";
          const holidayOk = isHolidayShow || entry.source !== "HOLIDAY";
          return restDayOk && shiftOk && mlOk && holidayOk && otOk && offOk && cosOk && ctoOk && obOk && lvOk;
        })
        .map((entry) => {
          const colors = entry.isRestDay
            ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" }
            : sourceColors[entry.source] || sourceColors["DEFAULT"];

          return {
            id: createEventId(),
            title:
              entry.source === "ML"
                ? `${formatTime(entry.dateTimeRange.dateFrom)}`
                : entry.isRestDay
                  ? "Rest Day"
                  : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start:
              entry.source === "ML"
                ? entry.dateTimeRange.dateFrom
                : entry.source === "DEFAULT"
                  ? data.date
                  : entry.dateTimeRange.dateFrom,
            end:
              entry.source === "ML"
                ? entry.dateTimeRange.dateFrom
                : entry.source === "DEFAULT"
                  ? data.date
                  : entry.dateTimeRange.dateTo,
            allDay: entry.source === "DEFAULT",
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: entry.source,
          };
        })
    );

    setCalendarEvents(mappedEvents);
  }, [rawCalendar, isRestDayShow, isHolidayShow, isMLShow, isOBShow, isOTShow, isShiftShow, isLVShow]);

  const fetchTeamMemberCalendar = useCallback(async (teamId?: number, requestData?: Record<string, any>) => {
    try {
      setLoading(true);
      const response = await apiService.post<CalendarInterface>(
        `/calendar/my-team/members/${teamId}/calendar`,
        requestData
      );
      setRawTeamCalendar(response);
    } catch (error) {
      console.error("Failed to fetch calendar:", error);
    } finally {
      setLoading(false);
    }
  }, []);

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

    const mappedEvents: EventInput[] = rawTeamCalendar.calendarDates.flatMap((data) =>
      data.entries
        .filter((entry) => {
          const restDayOk = isRestDayShow || !entry.isRestDay;
          const shiftOk = isShiftShow || entry.source != "DEFAULT" || entry.isRestDay;
          const mlOk = isMLShow || entry.source !== "ML";
          const otOk = isOTShow || entry.source !== "OT";
          const obOk = isOBShow || entry.source !== "OB";
          const lvOk = isLVShow || entry.source !== "BDL-LO001";
          const offOk = isOFFShow || entry.source !== "OFF";
          const cosOk = isCOSShow || entry.source !== "COS";
          const ctoOk = isCTOShow || entry.source !== "CTO";
          const holidayOk = isHolidayShow || entry.source !== "HOLIDAY";
          return restDayOk && shiftOk && mlOk && holidayOk && otOk && offOk && cosOk && ctoOk && obOk && lvOk;
        })
        .map((entry) => {
          const colors = entry.isRestDay
            ? { border: "#D4D4D4", text: "#A3A3A3", background: "#F7F7F7" }
            : sourceColors[entry.source] || sourceColors["DEFAULT"];

          return {
            id: createEventId(),
            title:
              entry.source === "ML"
                ? `${formatTime(entry.dateTimeRange.dateFrom)}`
                : entry.isRestDay
                  ? "Rest Day"
                  : `${formatTime(entry.dateTimeRange.dateFrom)} - ${formatTime(entry.dateTimeRange.dateTo)}`,
            start:
              entry.source === "ML"
                ? entry.dateTimeRange.dateFrom
                : entry.source === "DEFAULT"
                  ? data.date
                  : entry.dateTimeRange.dateFrom,
            end:
              entry.source === "ML"
                ? entry.dateTimeRange.dateFrom
                : entry.source === "DEFAULT"
                  ? data.date
                  : entry.dateTimeRange.dateTo,
            allDay: entry.source === "DEFAULT",
            borderColor: colors.border,
            textColor: colors.text,
            backgroundColor: colors.background,
            documentNo: entry.documentNo,
            source: entry.source,
          };
        })
    );

    setTeamCalendarEvents(mappedEvents);
  }, [rawTeamCalendar, isRestDayShow, isHolidayShow, isMLShow, isOBShow, isOTShow, isShiftShow, isLVShow]);

  const fetchTeamList = useCallback(async (dateOverride?: string) => {
    try {
      setLoading(true);
      const date = dateOverride ?? dayjs().format("YYYYMMDD");
      const params = { Date: date };
      const response = await apiService.get<TeamCalendarResponse>("/calendar/my-team/members", { params });
      setTeamMembers(response.items);
    } catch (error) {
      console.error("Failed to fetch calendar:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <CalendarContext.Provider
      value={{ calendarTabs, date, setDate, fetchCalendar, fetchTeamList, fetchTeamMemberCalendar }}>
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendarContext = (): CalendarContextI => {
  const context = useContext(CalendarContext);

  if (!context) {
    throw new Error("useCalendarContext must be used within a CalendarProvider");
  }

  return context;
};
