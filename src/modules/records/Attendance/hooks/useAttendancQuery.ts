import { useQuery } from "@tanstack/react-query";
import { AttendanceServices } from "../services/api";
import { IAttendanceResponse } from "../models/response/attendance.types";

export const useAttendanceQuery = (id: number, dateFrom: string, dateTo: string, datePayoutSchedule: string) => {
  return useQuery<IAttendanceResponse>({
    queryKey: ["attendance", dateFrom, dateTo],
    queryFn: () => AttendanceServices.useAttendance(id, dateFrom, dateTo, datePayoutSchedule),
  });
};
