// utils/overtime.ts
import { CreateEditOvertime } from "@/modules/menu/Overtime/models/request";
import dayjs from "dayjs";
import { DateTimeUtils } from "./DateTimeUtils";

export const normalizeOvertimeTimes = (values: CreateEditOvertime) => {
  if (!values) return null;

  const actual = values.Actual;
  const requested = values.Requested;
  const schedule = values.Schedule;

  if (!actual?.TimeIn || !actual?.TimeOut) return null;

  // --- Parse schedule base date ---
  const scheduleDate = DateTimeUtils.getIsoDateToDash(schedule.Date!);

  const [hoursIn, minutesIn] = schedule.TimeIn.split(":").map(Number);
  const [hoursOut, minutesOut] = schedule.TimeOut.split(":").map(Number);

  // --- Build schedule times ---
  let scheduleTimeIn = dayjs(scheduleDate).add(hoursIn, "hour").add(minutesIn, "minute").toDate();

  let scheduleTimeOut = dayjs(scheduleDate).add(hoursOut, "hour").add(minutesOut, "minute").toDate();

  // --- Handle overnight shift ---
  const isOvernightShift = schedule.ShiftTypeId === 2 || scheduleTimeOut <= scheduleTimeIn;

  if (isOvernightShift) {
    scheduleTimeOut = dayjs(scheduleTimeOut).add(1, "day").toDate();
  }

  // --- Actual times ---
  let actualTimeIn = dayjs(actual.TimeIn).toDate();
  let actualTimeOut = dayjs(actual.TimeOut).toDate();

  if (actualTimeOut <= actualTimeIn) {
    actualTimeOut = dayjs(actualTimeOut).add(1, "day").toDate();
  }

  // --- Requested times ---
  const requestedTimeInRaw = dayjs(`${DateTimeUtils.getIsoDateToDash(actualTimeIn.toString())} ${requested.TimeIn}`);

  const requestedTimeOutRaw = dayjs(`${DateTimeUtils.getIsoDateToDash(actualTimeOut.toString())} ${requested.TimeOut}`);

  let requestedTimeIn = requestedTimeInRaw.toDate();
  let requestedTimeOut = requestedTimeOutRaw.toDate();

  // --- Normalize requested range if crossing midnight ---
  if (requestedTimeOut <= requestedTimeIn) {
    requestedTimeOut = dayjs(requestedTimeOut).add(1, "day").toDate();
  }

  return {
    scheduleTimeIn,
    scheduleTimeOut,
    actualTimeIn,
    actualTimeOut,
    requestedTimeIn,
    requestedTimeOut,
    isOvernightShift,
  };
};
