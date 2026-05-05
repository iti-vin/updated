import apiService from "@/services/http";
import { ATTENDANCE } from "./url";
import { IAttendanceResponse } from "../models/response/attendance.types";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export const AttendanceServices = {
  useAttendance: async (
    id: number,
    dateFrom: string,
    dateTo: string,
    datePayoutSchedule: string
  ): Promise<IAttendanceResponse> => {
    const payload: IAttendanceRequest = {
      id: id ?? 0,
      dateFrom: DateTimeUtils.dateDashToDefault(dateFrom ?? null),
      dateTo: DateTimeUtils.dateDashToDefault(dateTo ?? null),
      datePayoutSchedule: DateTimeUtils.dateDashToDefault(datePayoutSchedule ?? null),
    };

    return apiService.post<IAttendanceResponse>(ATTENDANCE, payload);
  },
};
