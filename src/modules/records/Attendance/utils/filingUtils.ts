import { filingApplication } from "@shared/assets/data/attendance.json";

export const applicationName = {
  defaultSched: filingApplication.defaultSched,
  schedAssignment: filingApplication.schedAssignment,
} as const;

export const autoScheduleTypes = [applicationName.defaultSched, applicationName.schedAssignment];

export const isAutoScheduleFiling = (source?: string) => {
  return source ? autoScheduleTypes.includes(source) : false;
};
