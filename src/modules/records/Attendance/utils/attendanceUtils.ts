import { DateTimeFormat, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { IFillings, ISchedule, ITimeRecords, IWorkDate, IWorkHour } from "../models/response/attendance.types";
import { dayType, parseDayTypes, WorkSchedule } from "../constant";
import { FilingStatus } from "@shared/assets/types/Global";
import { filingApplication } from "@shared/assets/data/attendance.json";
import dayjs from "dayjs";

export interface ICalculatedHours {
  regularHours: number;
  otHours: number;
  ndHours: number;
  ndotHours: number;
  undertime: number;
  tardy: number;
  absences: number;
  totalWorkedHours: string;
  regularWorkedHours: string;
}

export function decimatToHoursMins(decimal: number): string {
  const [hStr, dStr = "0"] = decimal.toFixed(2).split(".");
  const hours = parseInt(hStr, 10);
  let minutes = (parseInt(dStr, 10) * 60) / 100;
  minutes = parseInt(minutes.toString().split(".")[0]);

  const hasNoHours = hours === 0;
  const hasNoMinutes = minutes === 0;

  if (hasNoHours) return "";
  if (hasNoMinutes) return `${hours}`;
  return `${hours}.${minutes}`;
}

export function getActualWorkHours(timeRecords?: ITimeRecords[]): {
  actualTimeInMilitary: string;
  actualTimeOutMilitary: string;
  actualTimeInStandard: string;
  actualTimeOutStandard: string;
} {
  const actualTimeInMilitary = timeRecords?.[0]?.timeInOut ? DateTimeUtils.militaryTime(timeRecords[0].timeInOut) : "";
  const actualTimeOutMilitary = timeRecords?.[1]?.timeInOut ? DateTimeUtils.militaryTime(timeRecords[1].timeInOut) : "";
  const actualTimeInStandard = timeRecords?.[0]?.timeInOut
    ? DateTimeUtils.isoToTimeUnits(timeRecords[0].timeInOut)
    : "";
  const actualTimeOutStandard = timeRecords?.[1]?.timeInOut
    ? DateTimeUtils.isoToTimeUnits(timeRecords[1].timeInOut)
    : "";
  return { actualTimeInMilitary, actualTimeOutMilitary, actualTimeInStandard, actualTimeOutStandard };
}

export function getSchedulHours(schedule?: ISchedule) {
  if (!schedule) return { schedStart: "", schedEnd: "" };

  const schedStart = DateTimeUtils.timeSecondsToUnits(schedule.timeIn || "");
  const schedEnd = DateTimeUtils.timeSecondsToUnits(schedule.timeOut || "");
  const startDecimal = DateTimeUtils.timeToDecimalHour(schedule.timeIn || "");
  const endDecimal = DateTimeUtils.timeToDecimalHour(schedule.timeOut || "");
  const startBreak = DateTimeUtils.timeToDecimalHour(schedule.breakIn || "");
  const endBreak = DateTimeUtils.timeToDecimalHour(schedule.breakOut || "");

  let scheduleTotalHours = "";

  const hasAllScheduleTimes = startDecimal !== null && endDecimal !== null && startBreak !== null && endBreak !== null;

  if (hasAllScheduleTimes) {
    const workDiff = endDecimal - startDecimal;
    const breakDiff = endBreak - startBreak;
    const totalScheduleHours = workDiff - breakDiff;
    scheduleTotalHours = decimatToHoursMins(totalScheduleHours);
  }

  return { schedStart, schedEnd, scheduleTotalHours };
}

export function getWorkDayInfo(workHour: IWorkHour, filings: IFillings[]) {
  const isRestDay = workHour?.dayType?.type === dayType.restDay;
  const isHoliday = [dayType.legalHoliday, dayType.specialHoliday].includes(workHour?.dayType?.type ?? "");
  const hasFiling = filings?.some((f) => f.source !== dayType.default) ?? false;
  return { isRestDay, isHoliday, hasFiling };
}

export function getScheduleTimes(workDate?: IWorkDate) {
  if (!workDate?.schedule) return { schedStart: 0, schedEnd: 0, breakStart: 0, breakEnd: 0 };
  return {
    schedStart: DateTimeUtils.timeToDecimalHour(workDate.schedule.timeIn),
    schedEnd: DateTimeUtils.timeToDecimalHour(workDate.schedule.timeOut),
    breakStart: DateTimeUtils.timeToDecimalHour(workDate.schedule.breakIn),
    breakEnd: DateTimeUtils.timeToDecimalHour(workDate.schedule.breakOut),
  };
}

export function getActualTimes(workDate?: IWorkDate) {
  if (!workDate?.timeRecords) return { workStart: 0, workEnd: 0 };
  return {
    workStart: DateTimeUtils.timeToDecimalHour(workDate.timeRecords[0]?.timeInOut),
    workEnd: DateTimeUtils.timeToDecimalHour(workDate.timeRecords[1]?.timeInOut),
  };
}

export function getDayTypeFlags(workDate?: IWorkDate) {
  const type = workDate?.workHour?.dayType?.type;
  const deductionCode = workDate?.workHour?.deduction?.code;
  const parsedTypes = parseDayTypes(type);

  const hasApprovedLeaveFiling =
    workDate?.filings?.some(
      (f) =>
        (f.source === filingApplication.leaveApplication && f.filingStatus?.name === FilingStatus.Posted) ||
        (f.source === filingApplication.leaveApplication && f.filingStatus?.name === FilingStatus.Approved)
    ) ?? false;

  return {
    isRestDay: parsedTypes.includes(dayType.restDay),
    isLeave: hasApprovedLeaveFiling || parsedTypes.includes(dayType.leave),
    isLegalHoliday: parsedTypes.includes(dayType.legalHoliday),
    isSpecialHoliday: parsedTypes.includes(dayType.specialHoliday),
    isAbsent: deductionCode === dayType.absence,
  };
}

export function getPercent(time: number, dayHours: number, scale: number) {
  return (time / dayHours) * scale;
}

export function getWidthPercent(start: number, end: number, dayHours: number, scale: number) {
  return ((end - start) / dayHours) * scale;
}

const ND_START = 22;
const ND_END = 30;

export function buildTimelineSegments(times: {
  schedStart: number | null;
  schedEnd: number | null;
  breakStart: number | null;
  breakEnd: number | null;
  workStart: number | null;
  workEnd: number | null;
  hasApprovedOvertime?: boolean;
  hasOvertimeFiling?: boolean;
  showEarlyHours?: boolean;
  showExcessHours?: boolean;
  absentSegment?: string;
  leaveSegment?: number | string;
  overtimeHours?: number;
  ndotHours?: number;
}) {
  const {
    schedStart,
    schedEnd,
    breakStart,
    breakEnd,
    workStart,
    workEnd,
    hasApprovedOvertime,
    hasOvertimeFiling,
    showEarlyHours,
    showExcessHours,
    absentSegment,
    leaveSegment,
    overtimeHours = 0,
    ndotHours = 0,
  } = times;

  const segments: Array<{ start: number; end: number; type: string }> = [];

  function pushSegment(from: number, to: number, type: string) {
    if (from < to) segments.push({ start: from, end: to, type });
  }

  function pushScheduledChunk(from: number, to: number) {
    if (from >= to) return;
    if (from < ND_START) pushSegment(from, Math.min(to, ND_START), "work");
    const ndFrom = Math.max(from, ND_START);
    const ndTo = Math.min(to, ND_END);
    if (ndFrom < ndTo) pushSegment(ndFrom, ndTo, "nightDifferential");
    if (to > ND_END) pushSegment(Math.max(from, ND_END), to, "work");
  }

  function pushOvertimeChunk(from: number, to: number) {
    if (from >= to) return;

    if (from < ND_START) {
      const otEnd = Math.min(to, ND_START);

      if (hasOvertimeFiling && hasApprovedOvertime) {
        pushSegment(from, otEnd, "overtimeApprove");
      } else if (hasOvertimeFiling && !hasApprovedOvertime) {
        pushSegment(from, otEnd, "overtime");
      } else if (!hasOvertimeFiling && showExcessHours) {
        pushSegment(from, otEnd, "overtime");
      }
    }

    const ndFrom = Math.max(from, ND_START);
    const ndTo = Math.min(to, ND_END);
    if (ndFrom < ndTo && hasApprovedOvertime) {
      pushSegment(ndFrom, ndTo, "nightDifferentialOvertime");
    }

    if (to > ND_END && hasApprovedOvertime) {
      pushSegment(Math.max(from, ND_END), to, "overtimeApprove");
    }
  }

  function pushAbsentSegment() {
    if (!absentSegment || schedStart === null || schedEnd === null) return;

    switch (absentSegment) {
      case WorkSchedule.AbsentW:
        pushSegment(schedStart, schedEnd, "absent");
        break;
      case WorkSchedule.AbsentFH:
        if (breakStart !== null) pushSegment(schedStart, breakStart, "absent");
        break;
      case WorkSchedule.AbsentSH:
        if (breakEnd !== null) pushSegment(breakEnd, schedEnd, "absent");
        break;
    }
  }

  function pushLeaveSegment() {
    if (!leaveSegment || schedStart === null || schedEnd === null) return;

    switch (leaveSegment) {
      case WorkSchedule.LeaveW:
        pushSegment(schedStart, schedEnd, "leave");
        break;
      case WorkSchedule.LeaveFH:
        if (breakStart !== null) pushSegment(schedStart, breakStart, "leave");
        break;
      case WorkSchedule.LeaveSH:
        if (breakEnd !== null) pushSegment(breakEnd, schedEnd, "leave");
        break;
    }
  }
  const isMissingWorkTimes = workStart === null || workEnd === null;
  if (isMissingWorkTimes) {
    pushAbsentSegment();
    pushLeaveSegment();

    const isAbsentWholeDay = absentSegment === WorkSchedule.AbsentW;
    const isLeaveWholeDay = leaveSegment === WorkSchedule.LeaveW;
    const isWholeDay = isAbsentWholeDay || isLeaveWholeDay;
    const hasAnyHalfDay = !isWholeDay && (absentSegment || leaveSegment);

    if (hasAnyHalfDay && breakStart !== null && breakEnd !== null) {
      pushSegment(breakStart, breakEnd, "break");
    }

    segments.sort((a, b) => a.start - b.start);
    const leftmostStart = segments.length > 0 ? segments[0].start : (schedStart ?? 0);
    const rightmostEnd = segments.length > 0 ? segments[segments.length - 1].end : (schedEnd ?? 0);
    return { segments, leftmostStart, rightmostEnd };
  }

  pushAbsentSegment();
  pushLeaveSegment();

  const isLateArrival = schedStart !== null && workStart > schedStart;
  if (isLateArrival) {
    if (leaveSegment === WorkSchedule.LeaveFH && breakEnd !== null) {
      if (workStart > breakEnd) {
        pushSegment(breakEnd, workStart, "late");
      }
    } else {
      pushSegment(schedStart, workStart, "late");
    }
  }

  const isEarlyArrival = schedStart !== null && workStart < schedStart;
  if (isEarlyArrival && showEarlyHours) pushSegment(workStart, schedStart, "early");

  const actualWorkStart = schedStart !== null ? Math.max(workStart, schedStart) : workStart;
  const schedEnd_ = schedEnd ?? workEnd;
  const actualWorkEnd = Math.min(workEnd, schedEnd_);

  const hasBreakWithinShift = breakStart !== null && breakEnd !== null && workEnd >= breakEnd && workStart < breakEnd;

  if (hasBreakWithinShift) {
    pushScheduledChunk(actualWorkStart, Math.min(breakStart, actualWorkEnd));

    const isBreakWithinWorkEnd = breakStart < actualWorkEnd;
    if (isBreakWithinWorkEnd) {
      pushSegment(breakStart, Math.min(breakEnd, actualWorkEnd), "break");
    }

    const isPostBreakBeforeWorkEnd = breakEnd < actualWorkEnd;
    if (isPostBreakBeforeWorkEnd) {
      pushScheduledChunk(breakEnd, actualWorkEnd);
    }
  } else {
    pushScheduledChunk(actualWorkStart, actualWorkEnd);
  }

  const hasUndertime = schedEnd !== null && workEnd < schedEnd;
  if (hasUndertime) pushSegment(workEnd, schedEnd, "undertime");

  if (schedEnd !== null && workEnd !== null && workEnd > schedEnd) {
    if (hasApprovedOvertime) {
      const rawOtRange = workEnd - schedEnd;
      const serverHours = overtimeHours + ndotHours;
      const gap = Math.max(rawOtRange - serverHours, 0);

      const otStart = schedEnd + gap;
      const otEnd = otStart + overtimeHours;
      const dayOtEnd = Math.min(otEnd, ND_START);
      if (overtimeHours > 0 && otStart < dayOtEnd) {
        pushSegment(otStart, dayOtEnd, "overtimeApprove");
      }

      if (ndotHours > 0) {
        const ndotStart = Math.max(otEnd, ND_START);
        const ndotEnd = ndotStart + ndotHours;
        const clampedEnd = Math.min(ndotEnd, ND_END);
        if (ndotStart < clampedEnd) {
          pushSegment(ndotStart, clampedEnd, "nightDifferentialOvertime");
        }
      }
    } else if (showExcessHours) {
      pushOvertimeChunk(schedEnd, workEnd);
    }
  }

  segments.sort((a, b) => a.start - b.start);
  const leftmostStart = segments.length > 0 ? segments[0].start : 0;
  const rightmostEnd = segments.length > 0 ? segments[segments.length - 1].end : 0;

  return { segments, leftmostStart, rightmostEnd };
}

export const isToday = dayjs().format(DateTimeFormat.DayDate);
