import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useAttendanceStore } from "../store";
import { workType, statusColors, dayType } from "../constant";
import { decimatToHoursMins, getActualWorkHours, getWorkDayInfo } from "../utils/attendanceUtils";
import { IWorkDate } from "../models/response/attendance.types";

interface Props {
  workDate: IWorkDate[];
}

export function useAttendanceRecords({ workDate }: Props) {
  const { selectedWorkDate } = useAttendanceStore();

  const workDateRecords = (workDate ?? []).map((item) => {
    const workHourType = item.workHour.dayType.hourType;
    const regularHours = workHourType.regular;
    const otHours = workHourType.overtime;

    const ndotHours = workHourType.nightDifferentialOvertime;

    const totalWorkedHours = decimatToHoursMins(regularHours + otHours + ndotHours);
    const workDate = DateTimeUtils.getIsoToWordDayDate(item.date);
    const { actualTimeInMilitary: workStart, actualTimeOutMilitary: workEnd } = getActualWorkHours(item.timeRecords);
    const workInfo = workType.find((w) => w.status === item.workHour?.dayType?.type) ?? null;
    const { isRestDay, isHoliday, hasFiling } = getWorkDayInfo(item.workHour, item.filings);
    const statusInfo = statusColors.find((s) => s.status === item.status) ?? {
      status: "Unknown",
      color: "#CCCCCC",
    };

    return {
      ...item,
      workDate,
      workStart,
      workEnd,
      totalWorkedHours,
      workInfo,
      isRestDay,
      isHoliday,
      hasFiling,
      statusInfo,
    };
  });

  const records = (selectedWorkDate?.filings ?? [])
    .filter((f) => f.source !== dayType.default)
    .map((item) => ({
      documentNo: item.documentNo ?? "-",
      type: item.source ?? "-",
      transactionDate: DateTimeUtils.getIsoDateWord(item.dateTransaction) ?? "-",
      status: item.filingStatus?.name ?? "-",
      remarks: selectedWorkDate?.status ?? "-",
    }));

  return {
    records,
    workDateRecords,
  };
}
