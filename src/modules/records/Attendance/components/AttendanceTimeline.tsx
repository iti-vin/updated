import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { IWorkDate } from "../models/response/attendance.types";
import { dayConfig, segmentType, varNum, WorkSchedule } from "../constant";
import TimelineSegment from "./ui/TimelineSegment";
import { buildTimelineSegments, getDayTypeFlags } from "../utils/attendanceUtils";
import { RefObject, useEffect, useCallback } from "react";
import { StatusName } from "@shared/assets/enums/Modal";
import { filingApplication } from "@shared/assets/data/attendance.json";
import { FilingStatus } from "@shared/assets/types/Global";

interface AttendanceTimelineProps {
  workDate: IWorkDate | null;
  isLoading?: boolean;
  scrollContainerRef?: RefObject<HTMLDivElement>;
  showEarlyHours?: boolean;
  showExcessHours?: boolean;
}

function timeStringToDecimal(timeStr: string): number {
  const [h, m] = timeStr.split(":").map(Number);
  return h + m / varNum.mins;
}

function resolveTimelineHours(workDate: IWorkDate | undefined): {
  schedStart: number | null;
  schedEnd: number | null;
  breakStart: number | null;
  breakEnd: number | null;
  workStart: number | null;
  workEnd: number | null;
  totalHours: number;
} {
  if (!workDate?.schedule) {
    return {
      schedStart: null,
      schedEnd: null,
      breakStart: null,
      breakEnd: null,
      workStart: null,
      workEnd: null,
      totalHours: varNum.dayHours,
    };
  }

  const sched = workDate.schedule;
  const schedStart = timeStringToDecimal(sched.timeIn);
  let schedEnd = timeStringToDecimal(sched.timeOut);
  let breakStart = sched.breakIn ? timeStringToDecimal(sched.breakIn) : null;
  let breakEnd = sched.breakOut ? timeStringToDecimal(sched.breakOut) : null;

  const isOvernightSchedule = schedEnd <= schedStart;
  if (isOvernightSchedule) {
    schedEnd += varNum.dayHours;
    if (breakStart !== null && breakStart < schedStart) breakStart += varNum.dayHours;
    if (breakEnd !== null && breakEnd < schedStart) breakEnd += varNum.dayHours;
  }

  let workStart: number | null = null;
  let workEnd: number | null = null;

  const records = workDate.timeRecords ?? [];
  if (records.length >= 1) {
    const inDate = new Date(records[0].timeInOut);
    workStart = inDate.getHours() + inDate.getMinutes() / varNum.mins;
  }
  if (records.length >= 2) {
    const outDate = new Date(records[records.length - 1].timeInOut);
    workEnd = outDate.getHours() + outDate.getMinutes() / varNum.mins;
    if (workEnd < workStart!) workEnd += varNum.dayHours;
  }

  const latestPoint = Math.max(schedEnd, workEnd ?? schedEnd);
  const minRequired = schedStart + 15;

  const totalHours = Math.max(varNum.dayHours, Math.ceil(latestPoint), Math.ceil(minRequired));
  return { schedStart, schedEnd, breakStart, breakEnd, workStart, workEnd, totalHours };
}

export default function AttendanceTimeline({
  workDate,
  isLoading,
  scrollContainerRef,
  showEarlyHours = false,
  showExcessHours = false,
}: AttendanceTimelineProps) {
  const { schedStart, schedEnd, breakStart, breakEnd, workStart, workEnd, totalHours } = resolveTimelineHours(
    workDate ?? undefined
  );

  const hasNoLogs = workDate?.timeRecords?.length === 1;

  const getPx = (time: number) => time * varNum.width;

  const autoScroll = useCallback(() => {
    if (!scrollContainerRef?.current || schedStart === null) return;
    const oneHourBefore = Math.max(schedStart - 1, 0);
    scrollContainerRef.current.scrollLeft = getPx(oneHourBefore);
  }, [schedStart]);

  useEffect(() => {
    if (!scrollContainerRef?.current) return;
    const scrollContainer = scrollContainerRef.current;
    let scrolled = false;

    const displayRo = new ResizeObserver(() => {
      if (!scrolled && scrollContainer.scrollWidth > 0) {
        scrolled = true;
        autoScroll();
        displayRo.disconnect();
      }
    });

    displayRo.observe(scrollContainer);

    if (scrollContainer.scrollWidth > 0) {
      scrolled = true;
      autoScroll();
      displayRo.disconnect();
    }

    return () => displayRo.disconnect();
  }, [workDate, schedStart, autoScroll]);

  const { isRestDay, isLeave, isLegalHoliday, isSpecialHoliday, isAbsent } = getDayTypeFlags(workDate ?? undefined);

  const timelineWidth = totalHours * varNum.width;
  const formatDisplayTime = (decimal: number) => DateTimeUtils.formatDecimalToTime(decimal % varNum.dayHours);
  const isCrossMidnight = totalHours > varNum.dayHours;

  const formatHourLabel = (index: number) => {
    const hour = index % varNum.dayHours;
    return `${String(hour).padStart(2, "0")}:00`;
  };

  const renderHourTicks = () => (
    <div className="relative mb-2">
      <div className="relative" style={{ width: `${timelineWidth}px`, height: "24px" }}>
        {Array.from({ length: totalHours + 1 }, (_, index) => {
          if (index === 0) return null;
          return (
            <div
              key={index}
              className="absolute text-xs text-gray-600"
              style={{
                left: `${getPx(index)}px`,
                transform: "translateX(-50%)",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}>
              {index < varNum.dayHours ? `${String(index).padStart(2, "0")}:00` : formatHourLabel(index)}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-px h-2 bg-gray-300" />
            </div>
          );
        })}
      </div>
    </div>
  );

  if (isLoading || !workDate) {
    return (
      <div style={{ width: `${timelineWidth}px` }}>
        {renderHourTicks()}
        <div className="relative h-12 bg-gray-100 rounded-lg overflow-hidden" />
      </div>
    );
  }

  const rawDeductionCode = workDate.workHour?.deduction?.code;
  const absentSegment =
    rawDeductionCode === WorkSchedule.AbsentW ||
    rawDeductionCode === WorkSchedule.AbsentFH ||
    rawDeductionCode === WorkSchedule.AbsentSH
      ? rawDeductionCode
      : undefined;

  const hasApprovedLeaveFiling =
    workDate.filings?.some(
      (f) =>
        f.source === filingApplication.leaveApplication &&
        (f.filingStatus?.name === FilingStatus.Approved || f.filingStatus?.name === FilingStatus.Posted)
    ) ?? false;

  const leaveSegment = hasApprovedLeaveFiling
    ? workDate.workHour?.leaveSegment
      ? String(workDate.workHour.leaveSegment)
      : undefined
    : undefined;

  const isHalfDayCombination =
    (absentSegment === WorkSchedule.AbsentFH || absentSegment === WorkSchedule.AbsentSH) &&
    (leaveSegment === WorkSchedule.LeaveFH || leaveSegment === WorkSchedule.LeaveSH);

  function getDayConfig() {
    if (isRestDay) return dayConfig.restDay;
    if (isLegalHoliday) return dayConfig.legalHoliday;
    if (isSpecialHoliday) return dayConfig.specialHoliday;
    if (isLeave) return dayConfig.leave;

    const hasApprovedLeave = workDate?.filings?.some(
      (filing) =>
        filing.source === filingApplication.leaveApplication && filing.filingStatus?.name === StatusName.Approved
    );
    if (isAbsent && hasApprovedLeave) return dayConfig.leave;
    if (isAbsent) return dayConfig.absent;

    return null;
  }

  const day = getDayConfig();
  const start = schedStart ?? 0;
  const end = schedEnd ?? 0;

  const hasUnapprovedLeaveSegment = !!workDate.workHour?.leaveSegment && !hasApprovedLeaveFiling;

  if (hasNoLogs || hasUnapprovedLeaveSegment) {
    return (
      <div style={{ width: `${timelineWidth}px` }}>
        {renderHourTicks()}
        <div className="relative h-12 rounded-lg overflow-hidden flex bg-gray-100">
          {isCrossMidnight && (
            <div className="absolute top-0 h-full w-px z-10" style={{ left: `${getPx(varNum.dayHours)}px` }} />
          )}
          <TimelineSegment
            left={`${getPx(start)}px`}
            width={`${getPx(end - start)}px`}
            backgroundColor={dayConfig.noLogs.bgColor}
            color={dayConfig.noLogs.textColor}
            zIndex={1}
            label={dayConfig.noLogs.type}
            tooltipContent={`${dayConfig.noLogs.type}: ${formatDisplayTime(start)} - ${formatDisplayTime(end)}`}
            isLeftEdge={true}
            isRightEdge={true}
          />
        </div>
      </div>
    );
  }

  if (day && !workDate?.timeRecords?.length && !isHalfDayCombination) {
    const { type, bgColor, textColor } = day;
    return (
      <div style={{ width: `${timelineWidth}px` }}>
        {renderHourTicks()}
        <div className="relative h-12 rounded-lg overflow-hidden flex bg-gray-100">
          {isCrossMidnight && (
            <div className="absolute top-0 h-full w-px z-10" style={{ left: `${getPx(varNum.dayHours)}px` }} />
          )}
          <TimelineSegment
            left={`${getPx(start)}px`}
            width={`${getPx(end - start)}px`}
            backgroundColor={bgColor}
            color={textColor}
            zIndex={1}
            label={type}
            tooltipContent={`${type}: ${formatDisplayTime(start)} - ${formatDisplayTime(end)}`}
            isLeftEdge={true}
            isRightEdge={true}
          />
        </div>
      </div>
    );
  }

  const hasApprovedOvertime =
    workDate?.filings?.some(
      (filing) => filing.source === "Overtime" && filing.filingStatus?.name === FilingStatus.Approved
    ) ?? false;

  const hasOvertimeFiling =
    workDate?.filings?.some(
      (filing) =>
        filing.source === "Overtime" &&
        [FilingStatus.Filed, FilingStatus.Reviewed, FilingStatus.Approved].includes(
          filing.filingStatus?.name as FilingStatus
        )
    ) ?? false;

  const overtimeHours = workDate.workHour?.dayType?.hourType?.overtime ?? 0;
  const ndotHours = workDate.workHour?.dayType?.hourType?.nightDifferentialOvertime ?? 0;

  const { segments, leftmostStart, rightmostEnd } = buildTimelineSegments({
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
    overtimeHours,
    ndotHours,
  });

  return (
    <div style={{ width: `${timelineWidth}px` }}>
      {renderHourTicks()}
      <div className="relative h-10 bg-gray-100 rounded-lg overflow-hidden">
        {schedStart !== null && schedEnd !== null && (
          <div
            className="absolute top-0 h-full bg-gray-200 opacity-50"
            style={{
              left: `${getPx(schedStart)}px`,
              width: `${getPx(schedEnd - schedStart)}px`,
            }}
          />
        )}

        {isCrossMidnight && (
          <div
            className="absolute top-0 h-full w-px opacity-80 z-10"
            style={{ left: `${getPx(varNum.dayHours)}px` }}
            title="Midnight"
          />
        )}

        {segments.map((seg, idx) => {
          const { color: bgColor, label } = segmentType[seg.type as keyof typeof segmentType] || segmentType.work;
          return (
            <TimelineSegment
              key={idx}
              left={`${getPx(seg.start)}px`}
              width={`${getPx(seg.end - seg.start)}px`}
              backgroundColor={bgColor}
              color="var(--white)"
              zIndex={2}
              label={label}
              tooltipContent={`${label}: ${formatDisplayTime(seg.start)} - ${formatDisplayTime(seg.end)}`}
              isLeftEdge={seg.start === leftmostStart}
              isRightEdge={seg.end === rightmostEnd}
            />
          );
        })}
      </div>
    </div>
  );
}
