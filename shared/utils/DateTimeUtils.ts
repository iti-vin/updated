import customParseFormat from "dayjs/plugin/customParseFormat";
import dayjs from "dayjs";
import { varNum } from "@/modules/records/Attendance/constant";

dayjs.extend(customParseFormat);

export enum DateTimeFormat {
  DayDate = "ddd, MMM DD, YYYY",
  HalfMonthWord = "MMM DD, YYYY",
  MonthDay = "MMM DD",
  DayYear = "DD, YYYY",
  IsoBasic = "YYYYMMDD",
  MilitaryTime = "HH:mm",
  StandardTime = "hh:mm A",
}

export const DateTimeUtils = {
  day: () => dayjs(),
  dayToDate: () => dayjs().toDate(),

  dayDateComplete: () => dayjs().format("MMMM DD, YYYY, dddd"),
  dayDateComplete2: () => dayjs().format("MMMM DD, YYYY dddd"),
  dayTimeWithSeconds: () => dayjs().format("h:mm:ss A"),

  getDay: () => dayjs(),
  getDayIso: () => dayjs().toISOString(),
  getCurrYear: () => dayjs().format("YYYY"),
  getCurrDateDefault: () => dayjs().format("YYYYMMDD"),
  getCurrDateDefaultAddDay: () => dayjs().add(1, "day").format("YYYYMMDD"),
  getCurrDateDefaultLessDay: () => dayjs().subtract(1, "day").format("YYYYMMDD"),

  getCurrTimeDefault: (date: string) => dayjs(date).format("HH:mm:ss"),
  getCurrTimeWithSecondsUnits: () => dayjs().format("hh:mm:ss A"),
  getCurrWordMonth: () => dayjs().format("MMMM"),
  getCurrWordYear: () => dayjs().format("YYYY"),
  getCurrDateDash: () => dayjs().format("YYYY-MM-DD"),
  getNextDateDash: (iso?: string) =>
    dayjs(iso ?? dayjs().format("YYYY-MM-DD"))
      .add(1, "day")
      .format("YYYY-MM-DD"),

  parseToISO: (raw: string): string | null => {
    const d = dayjs(raw, ["MMMM D, YYYY", "YYYY-MM-DD", "MMM D, YYYY"], false);
    return d.isValid() ? d.format("YYYY-MM-DD") : null;
  },

  parseInputToISO: (input: string): string | null => {
    let d = dayjs(input, "MM/DD/YYYY", true);
    if (d.isValid()) return d.format("YYYY-MM-DD");

    return DateTimeUtils.parseToISO(input);
  },

  formatTime: (time?: string) => {
    if (!time) return "";

    const parsed = dayjs(time);
    if (!parsed.isValid()) return "";

    return parsed.format("h:mm A");
  },

  formatDateWithGMT: (dateStr: string) => {
    if (!dateStr) return "";
    const match = dateStr.match(/([+-]\d{2}):\d{2}$/);
    const hours = match ? parseInt(match[1], 10) : 0;

    const gmt = `GMT${hours >= 0 ? "+" : ""}${hours}`;

    return `${gmt}`;
  },

  calculateHoursAndMinutes: (records: { date: string }[]) => {
    if (!records || records.length < 2) return "";

    const [start, end] = records;

    const startDate = dayjs(start.date);
    const endDate = dayjs(end.date);

    if (!startDate.isValid() || !endDate.isValid()) return "";

    const totalMinutes = endDate.diff(startDate, "minute");

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${hours}h ${minutes}m`;
  },
  getCurrDateDashWithTZ: () => dayjs().format("YYYY-MM-DDT00:00:00"),
  getCurrDateWord: () => dayjs().format("MMMM DD, YYYY"),
  getCurrDateDashLessDay: () => dayjs().subtract(1, "day").format("YYYY-MM-DD"),
  getCurrDateDashAddDay: () => dayjs().add(1, "day").format("YYYY-MM-DD"),

  getCurrDateWordWithDay: () => dayjs().format("MMMM D, YYYY, dddd"),

  getIsoTimeDefaultWithUnits: (date: string) => dayjs(date).format("hh:mm A"),
  getIsoDateWithBackSlash: (date: string) => dayjs(date).format("MM/DD/YYYY"),
  getIsoDateWithMonthName: (date: string) => dayjs(date).format(DateTimeFormat.HalfMonthWord),
  getIsoDateFull: (date: string) => dayjs(date).format("YYYYMMDD"),
  getIsoDateToDash: (date: string) => dayjs(date).format("YYYY-MM-DD"),
  getIsoDateToIso: (date: string) => dayjs(date).format("YYYY-MM-DDT00:00:00"),
  getIsoDateWord: (date: string) => dayjs(date).format(DateTimeFormat.HalfMonthWord),
  getMonthDayOnly: (date: string) => dayjs(date).format(DateTimeFormat.MonthDay),
  getIsoDateFullWord: (date: string) => dayjs(date).format("MMMM DD, YYYY"),

  dateToDate: (date: string) => dayjs(date).toDate(),
  dateWordToDefault: (date: string) => dayjs(date, "MMMM DD, YYYY").format("YYYYMMDD"),
  dateDefaultToFullWord: (date: string) => dayjs(date, "YYYYMMDD").format("MMMM DD, YYYY, dddd"),
  dateToDefaultHalfFullDate: (date: string) => dayjs(date, "YYYYMMDD").format("MM/DD/YY, dddd"),
  dateDefaultToWord: (date: string) => dayjs(date, "YYYYMMDD").format("MMMM DD, YYYY"),
  dateDefaultToDate: (date: string) => dayjs(date, "YYYYMMDD").toDate(),
  dateDefaultToHalfWord: (date: string) => dayjs(date, "YYYYMMDD").format("MMMM DD"),

  dateDashToDefault: (date: string) => dayjs(date, "YYYY-MM-DD").format("YYYYMMDD"),
  dateDashToDefaultAddDay: (date: string) => dayjs(date, "YYYY-MM-DD").add(1, "day").format("YYYY-MM-DD"),
  dateDashToDefaultLessDay: (date: string) => dayjs(date, "YYYY-MM-DD").subtract(1, "day").format("YYYY-MM-DD"),

  dateDefaultToHalfMonthWord: (date: string) =>
    dayjs(date, DateTimeFormat.IsoBasic).format(DateTimeFormat.HalfMonthWord),
  dateDefaultToHalfMonthDay: (date: string) => dayjs(date, "YYYYMMDD").format("MMM DD, ddd"),
  dateDefaultToWordMonthYear: (date: string) => dayjs(date, "YYYYMMDD").format("MMMM, YYYY"),
  dateDashToWordMonthYear: (date: string) => dayjs(date, "YYYY-MM-DD").format("MMMM, YYYY"),

  dateWordToDash: (date: string) => dayjs(date, "MMMM DD, YYYY").format("YYYY-MM-DD"),
  dateDashToWord: (date: string) => dayjs(date, "YYYY-MM-DD").format("MMMM DD, YYYY"),
  dateDashToWithTZ: (date: string) => dayjs(date, "YYYY-MM-DD").format("YYYY-MM-DDT00:00:00"),
  nextDayIsoDate: (date: string) => dayjs(date, "YYYY-MM-DD").add(1, "day").format("YYYY-MM-DDT00:00:00"),
  nextDayFromIsoDate: (date: string) => dayjs(date, "YYYY-MM-DDT00:00:00").add(1, "day").format("YYYY-MM-DDT00:00:00"),
  dateDashToWithTZLessDay: (date: string) => dayjs(date, "YYYY-MM-DD").subtract(1, "day").format("YYYY-MM-DDT00:00:00"),

  dateToDefault: (date: string) => dayjs(date, "MMMM DD, YYYY").subtract(1, "day").format("YYYY-MM-DDT00:00:00"),
  dateDefaultToDash: (date: string) => dayjs(date, "YYYYMMDD").format("YYYY-MM-DD"),
  dateLessDayToDash: (date: string) => dayjs(date).subtract(1, "day").format("YYYY-MM-DD"),
  dateAddDayToDash: (date: string) => dayjs(date).add(1, "day").format("YYYY-MM-DD"),
  dateDashToStartToDate: (date: string) => dayjs(date, "YYYY-MM-DD").startOf("day").toDate(),
  dateCheckYesterday: (date: string) => dayjs(date).isSame(dayjs().subtract(1, "day"), "day"),
  dateCheckTomorrow: (date: string) => dayjs(date).isSame(dayjs().add(1, "day"), "day"),
  dateCheckToday: (date: string) => dayjs(date).isSame(dayjs(), "day"),

  isoToDateWord: (date: string) => dayjs(date).format("MMMM DD, YYYY"),
  isoToDateDash: (date: string) => dayjs(date).format("YYYY-MM-DD"),
  isoToDateDefault: (date: string) => dayjs(date).format("YYYYMMDD"),
  isoToDateSlash: (date: string) => {
    return dayjs(date).format("MM/DD/YYYY");
  },

  isoToTimeUnits: (time: string) => dayjs(time).format(DateTimeFormat.StandardTime),
  isoToTimeSecondToPMAM: (time: string) => dayjs(time, "HH:mm:ss").format("hh:mm A"),
  timeWithSecondstoFullSeconds: (time: string) => dayjs(time, "HH:mm:ss").format("h:mm:ss A"),
  isoToDate: (time: string) => dayjs(time).toDate(),
  isoToDefaultTime: (time: string) => dayjs(time).format("HH:mm:00"),

  timeToDate: (time: string) => dayjs(time, "h:mm:ss").toDate(),
  timeWithSeconds: (time: string) => dayjs(time).format("HH:mm:ss"),
  militaryTime: (time: string) => dayjs(time).format(DateTimeFormat.MilitaryTime),
  timeSecondsSetZeroSeconds: (time: string) => dayjs(time, "HH:mm:ss").format("HH:mm:00"),
  timeSecondsToUnits: (time: string) => {
    const parsed = dayjs(time, "HH:mm:ss", true);
    return parsed.isValid() ? parsed.format(DateTimeFormat.StandardTime) : time;
  },

  halfDayHour: (time: string): string => {
    if (!time) return "";
    let parsed = dayjs(time, "HH:mm:ss", true);
    if (!parsed.isValid()) parsed = dayjs(time, "HH:mm", true);
    if (!parsed.isValid()) parsed = dayjs(time, "HH:mm:ss");
    return parsed.isValid() ? parsed.format("h:mm A") : time;
  },

  timeSingleToDouble: (time: string) => dayjs(time, "h:mm A").format("h:mm A"),

  defaultStartDate: (date: string) => dayjs(date, "YYYYMMDD").startOf("day").toDate(),
  defaultEndDate: (date: string) => dayjs(date, "YYYYMMDD").endOf("day").toDate(),
  monthDayConvert: (date: string) => dayjs(date, "YYYYMMDD").format("MMMM DD"),
  monthDayHalfWordMonthConvert: (date: string) => dayjs(date, DateTimeFormat.IsoBasic).format(DateTimeFormat.MonthDay),
  dayYearConvert: (date: string) => dayjs(date, DateTimeFormat.IsoBasic).format(DateTimeFormat.DayYear),

  toDateRange: (one: string, two: string) => {
    if (dayjs(one).isSame(dayjs(two), "day")) {
      return DateTimeUtils.dateDefaultToWord(one);
    } else if (dayjs(one).isSame(dayjs(two), "month")) {
      return `${DateTimeUtils.monthDayConvert(one)} - ${DateTimeUtils.dayYearConvert(two)}`;
    } else {
      return `${DateTimeUtils.monthDayConvert(one)} - ${DateTimeUtils.dateDefaultToWord(two)}`;
    }
  },

  toDateRangeHalftMonthWord: (one: string, two: string) => {
    if (dayjs(one).isSame(dayjs(two), "day")) {
      return DateTimeUtils.dateDefaultToHalfMonthWord(one);
    } else if (dayjs(one).isSame(dayjs(two), "month")) {
      return `${DateTimeUtils.monthDayHalfWordMonthConvert(one)} - ${DateTimeUtils.dayYearConvert(two)}`;
    } else {
      return `${DateTimeUtils.monthDayHalfWordMonthConvert(one)} - ${DateTimeUtils.dateDefaultToHalfMonthWord(two)}`;
    }
  },

  twoTimeRangeFormat: (one: string, two: string) => {
    const first = dayjs(one, "HH:mm:ss").format("h:mm A");
    const second = two ? dayjs(two, "HH:mm:ss").format("h:mm A") : "";
    return first + (two ? " - " + second : "");
  },

  fromTwoDateToTwoTimeRangeFormat: (one: string, two: string) => {
    const first = dayjs(one).format("h:mm A");
    const second = two ? dayjs(two).format("h:mm A") : "";
    return first + (two ? " - " + second : "");
  },

  getWeekRange: (date?: string) => {
    const base = date ? dayjs(date, "YYYY-MM-DD") : dayjs();
    const startOfWeek = base.startOf("week").add(1, "day");
    const endOfWeek = base.endOf("week").add(1, "day");
    const sameMonth = startOfWeek.month() === endOfWeek.month();
    if (sameMonth) {
      return `${startOfWeek.format("MMM DD")} - ${endOfWeek.format("DD, YYYY")}`;
    } else {
      return `${startOfWeek.format("MMM DD")} - ${endOfWeek.format("MMM DD, YYYY")}`;
    }
  },

  getWeekRangeParams: (date: Date) => {
    const base = dayjs(date);
    const start = base.startOf("week").add(1, "day");
    const end = base.endOf("week").add(1, "day");
    return {
      dateFrom: start.format("YYYY-MM-DD"),
      dateTo: end.format("YYYY-MM-DD"),
    };
  },

  formatHoursToHM(decimalHours: number): string {
    const hours = Math.floor(decimalHours);
    const minutes = Math.round((decimalHours - hours) * varNum.mins);
    return `${hours}h ${minutes}m`;
  },

  dayWithDate: (date: string) => dayjs(date).format("MMMM D, YYYY"),

  getIsoToWordDayDate: (date: string) => dayjs(date).format(DateTimeFormat.DayDate),

  getMonthYear: (dateStr: string) => dayjs(dateStr).format("MMM YYYY"),

  getDaysBetween: (fromDate: string, toDate: string): number => {
    const from = dayjs(fromDate);
    const to = dayjs(toDate);

    return to.diff(from, "day") + varNum.day;
  },

  getRangeByDays: (date: Date, days: number) => {
    const base = dayjs(date);
    let start: dayjs.Dayjs;
    let end: dayjs.Dayjs;

    if (days > 0) {
      start = base.subtract(days - varNum.day, "day").startOf("day");
      end = base.endOf("day");
    } else {
      start = base.add(days + varNum.day, "day").startOf("day");
      end = base.endOf("day");
    }

    return {
      dateFrom: start.format("YYYY-MM-DD"),
      dateTo: end.format("YYYY-MM-DD"),
    };
  },

  getTimeRange: (dateFrom?: string, dateTo?: string) => {
    if (!dateFrom && !dateTo) return "";

    const from = dateFrom ? dayjs(dateFrom).format("hh:mm A") : "";
    const to = dateTo ? dayjs(dateTo).format("hh:mm A") : "";

    if (from && to) return `${from} - ${to}`;
    if (from) return from;
    if (to) return to;

    return "";
  },

  timeToDecimalHour: (time?: string): number | null => {
    if (!time) return null;
    const t = time.includes("T") ? time.split("T")[1] : time;
    const parsed = dayjs(t, ["HH:mm:ss", "HH:mm"], true);
    if (!parsed.isValid()) return null;
    const h = parsed.hour();
    const m = parsed.minute();
    const s = parsed.second();
    return h + m / varNum.mins + s / varNum.secondsHour;
  },

  formatDecimalToTime: (decimalHour: number): string => {
    return dayjs()
      .startOf("day")
      .add(decimalHour * varNum.mins, "minute")
      .format("HH:mm");
  },

  addDays: (date: string, days: number) => dayjs(date).add(days, "days").format("YYYY-MM-DD"),

  getMonthDay: (date: string) => {
    const original = new Date(date);
    const month = original.getMonth();
    const day = original.getDate();

    return { month, day };
  },

  normalizeTimeRange: (timeIn: string, timeOut: string) => {
    if (!timeIn || !timeOut) {
      return {
        timeIn,
        timeOut,
        isOvernight: false,
        durationMinutes: 0,
      };
    }

    const [inH, inM] = timeIn.split(":").map(Number);
    const [outH, outM] = timeOut.split(":").map(Number);

    const timeInMinutes = inH * 60 + inM;
    let timeOutMinutes = outH * 60 + outM;

    let isOvernight = false;

    if (timeOutMinutes <= timeInMinutes) {
      timeOutMinutes += 24 * 60;
      isOvernight = true;
    }

    return {
      timeIn,
      timeOut,
      isOvernight,
      durationMinutes: timeOutMinutes - timeInMinutes,
    };
  },
};

export const AbbreviatedMonthDateRange = (fromDateStr: string, toDateStr: string): string => {
  const from = dayjs(fromDateStr);
  const to = dayjs(toDateStr);

  const sameDay = from.date() === to.date() && from.month() === to.month() && from.year() === to.year();

  const sameMonth = from.month() === to.month() && from.year() === to.year();

  if (sameDay) {
    return from.format(DateTimeFormat.HalfMonthWord);
  }

  return sameMonth
    ? `${from.format(DateTimeFormat.MonthDay)} - ${to.format(DateTimeFormat.DayYear)}`
    : `${from.format(DateTimeFormat.MonthDay)} - ${to.format(DateTimeFormat.HalfMonthWord)}`;
};

export const generateTimestampId = (prefix = "") =>
  `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
export const formatNumber = (value: number) => {
  if (Number.isInteger(value)) {
    return value.toLocaleString("en-US");
  }
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const MonthDateSameDay = (fromDateStr: string, toDateStr: string): string => {
  const from = dayjs(fromDateStr);
  const to = dayjs(toDateStr);

  const sameMonthAndYear = from.month() === to.month() && from.year() === to.year();
  const sameDay = from.date() === to.date() && sameMonthAndYear;

  if (sameDay) {
    return to.format(DateTimeFormat.HalfMonthWord);
  }

  if (sameMonthAndYear) {
    return `${from.format(DateTimeFormat.MonthDay)} - ${to.format(DateTimeFormat.DayYear)}`;
  }
  return `${from.format(DateTimeFormat.MonthDay)} - ${to.format(DateTimeFormat.HalfMonthWord)}`;
};

export const formatSameYear = (fromDateStr: string, toDateStr: string): string => {
  const from = dayjs(fromDateStr);
  const to = dayjs(toDateStr);

  if (!from.isValid() || !to.isValid()) return "";

  const sameYear = from.year() === to.year();

  if (sameYear) {
    // e.g. "January - December 2025"
    return `${from.format("MMM")} - ${to.format("MMM YYYY")}`;
  }

  return `${from.format("MMM YYYY")} - ${to.format("MMM YYYY")}`;
};

normalizeTimeRange: (timeIn: string, timeOut: string) => {
  if (!timeIn || !timeOut) {
    return { timeIn, timeOut, isOvernight: false };
  }

  const [inH, inM] = timeIn.split(":").map(Number);
  const [outH, outM] = timeOut.split(":").map(Number);

  const timeInMinutes = inH * 60 + inM;
  let timeOutMinutes = outH * 60 + outM;

  let isOvernight = false;

  if (timeOutMinutes <= timeInMinutes) {
    timeOutMinutes += 24 * 60;
    isOvernight = true;
  }

  return {
    timeIn,
    timeOut,
    isOvernight,
    durationMinutes: timeOutMinutes - timeInMinutes,
  };
};
