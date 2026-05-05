import { useAttendanceStore } from "@/modules/records/Attendance/store";
import { decimatToHoursMins, getActualWorkHours, getSchedulHours } from "../utils/attendanceUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export function useAttendanceFields() {
  const { selectedWorkDate } = useAttendanceStore();

  if (!selectedWorkDate) {
    return {
      schedStart: "",
      schedEnd: "",
      actualTimeIn: "",
      actualTimeOut: "",
      totalWorkedHours: "0",
      regularWorkedHours: "0",
      regularHours: 0,
      ndHours: 0,
      otHours: 0,
      ndotHours: 0,
      undertime: 0,
      tardy: 0,
      absence: 0,
      workDate: "",
    };
  }

  const workDate = DateTimeUtils.getIsoToWordDayDate(selectedWorkDate.date);
  const { schedStart, schedEnd, scheduleTotalHours } = getSchedulHours(selectedWorkDate.schedule);

  const { actualTimeInStandard, actualTimeOutStandard, actualTimeInMilitary, actualTimeOutMilitary } =
    getActualWorkHours(selectedWorkDate.timeRecords);
  const workHourType = selectedWorkDate.workHour.dayType.hourType;
  const deductionHourType = selectedWorkDate.workHour.deduction;
  const regularHours = workHourType.regular;
  const regularWorkedHours = decimatToHoursMins(regularHours);
  const otHours = workHourType.overtime;
  const ndHours = workHourType.nightDifferential;
  const ndotHours = workHourType.nightDifferentialOvertime;
  const undertime = deductionHourType.undertime;
  const tardy = deductionHourType.tardy;
  const absence = deductionHourType.absences;
  const totalWorkedHours = decimatToHoursMins(regularHours + otHours + ndotHours);

  return {
    workDate,
    schedStart,
    schedEnd,
    scheduleTotalHours,
    actualTimeInMilitary,
    actualTimeOutMilitary,
    actualTimeInStandard,
    actualTimeOutStandard,
    regularWorkedHours,
    otHours,
    ndHours,
    ndotHours,
    undertime,
    tardy,
    absence,
    totalWorkedHours,
  };
}
