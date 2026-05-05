import apiService from "@/services/http";
import { DateRangeType, LookUpResponse } from "@shared/assets/types/Global";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

export interface PersonalCalendar {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  calendarDates: CalendarDates[];
  dateTransaction: string;
}

export interface CalendarDates {
  date: string;
  entries: Entries[];
}

interface Entries {
  sourceId: number;
  documentNo: string;
  dateTimeRange: DateRangeType;
  filingStatus: LookUpResponse;
  source: string;
  isRestDay: true;
}

export const usePersonalCalendar = (dateOverride?: string) => {
  return useQuery<PersonalCalendar>({
    queryKey: ["calendar", "personal", dateOverride],
    queryFn: async () => {
      const date = dateOverride ?? dayjs().format("YYYYMMDD");
      const params = { Date: date };
      const result = await apiService.get<PersonalCalendar>("/calendar/me", { params });
      return result;
    },
    enabled: !!dateOverride,
  });
};

export const useTeamCalendar = (teamId?: number, requestData?: Record<string, any>) => {
  return useQuery<PersonalCalendar>({
    queryKey: ["calendar", "team", requestData],
    queryFn: async () => {
      const result = await apiService.post<PersonalCalendar>(`/calendar/my-team/members/${teamId}/calendar`, requestData);
      return result;
    },
    enabled: teamId != 0,
  });
};
