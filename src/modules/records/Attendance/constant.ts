export const MODAL_TYPE = {
  VIEW_DETAILS: "ViewDetails",
} as const;

export const statusColors = [
  { status: "Approved", color: "#1E8449" },
  { status: "Pending Approval", color: "#00C3CA" },
];

export const workType = [
  { status: "Legal Holiday", bgColor: "var(--holiday", color: "var(--white)" },
  { status: "Special Holiday", bgColor: "var(--holiday", color: "var(--white)" },
  { status: "Rest Day", bgColor: "var(--rest-day)", color: "var(--dark-gray)" },
  { status: "Regular Day", bgColor: "#AAB7B8", color: "var(--white)" },
  { status: "Leave", bgColor: "var(--leave)", color: "var(--white)" },
];

export const varNum = {
  day: 1,
  days: 15,
  width: 85,
  dayHours: 24,
  percent: 100,
  mins: 60,
  secondsHour: 3600,
};

export const dayType = {
  restDay: "Rest Day",
  legalHoliday: "Legal Holiday",
  specialHoliday: "Special Holiday",
  absence: "ABS-W",
  leave: "Leave",
  default: "DEFAULT",
  regularDay: "Regular Day",
};

const DAY_TYPE_KEYWORDS = Object.values(dayType);

export function parseDayTypes(dayType?: string): string[] {
  if (!dayType) return [];

  return DAY_TYPE_KEYWORDS.filter((type) => dayType.includes(type));
}

export const badgeType = {
  leaveType: "leave",
  status: "status",
} as const;
export type BadgeType = (typeof badgeType)[keyof typeof badgeType];

export const segmentType = {
  work: { label: "Work Hours", color: "var(--work-hours)" },
  break: { label: "Break", color: "var(--break-hours" },
  late: { label: "Late", color: "var(--no-logs)" },
  undertime: { label: "Undertime", color: "var(--work-hours)" },
  overtime: { label: "Excess Hours", color: "#5CB85C" },
  overtimeApprove: { label: "Overtime", color: "var(--overtime)" },
  early: { label: "Early Hours", color: "var(--light-blue)" },
  nightDifferential: { label: "Night Differential", color: "var(--night-diff)" },
  nightDifferentialOvertime: { label: "ND Overtime", color: "var(--night-diff-ot)" },
  absent: { label: "Absent", color: "var(--no-logs)" },
  leave: { label: "Leave", color: "var(--leave)" },
} as const;

export const dayConfig = {
  legalHoliday: {
    type: "Legal Holiday",
    bgColor: "var(--holiday)",
    textColor: "var(--white)",
  },
  specialHoliday: {
    type: "Special Holiday",
    bgColor: "var(--holiday)",
    textColor: "var(--white)",
  },
  leave: {
    type: "Leave",
    bgColor: "var(--leave)",
    textColor: "var(--white)",
  },
  restDay: {
    type: dayType.restDay,
    bgColor: "var(--rest-day)",
    textColor: "var(--white)",
  },
  absent: {
    type: "No logs",
    bgColor: "var(--no-logs)",
    textColor: "var(--white)",
  },
  noLogs: {
    type: "No Logs",
    bgColor: "var(--no-logs)",
    textColor: "var(--white)",
  },
} as const;

export function getDayTypeConfig(type: string) {
  return Object.values(dayConfig).find((config) => config.type === type);
}

export function parseRestDayTypes(dayTypeStr?: string): string[] {
  if (!dayTypeStr) return [];

  if (dayTypeStr.includes(dayType.restDay)) {
    return [dayType.restDay];
  }

  return DAY_TYPE_KEYWORDS.filter((type) => dayTypeStr.includes(type));
}

export enum WorkSchedule {
  COS = "COS",
  Default = "DEFAULT",
  SA = "SA",
  COSLabel = "Change of",
  WorkSchedule = "Work",
  DefaultScheule = "Default Schedule",
  ChangeSchedule = "change",
  Work = "work",
  AbsentW = "ABS-W",
  AbsentFH = "ABS-1",
  AbsentSH = "ABS-2",
  LeaveW = "W",
  LeaveFH = "1",
  LeaveSH = "2",
}
