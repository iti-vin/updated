import { LookUpResponse } from "@shared/assets/types/Global";

export interface IAttendanceResponse {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  workDate: IWorkDate[];
  daysAbsent: number;
  daysTardy: number;
  daysWithExcessHours: number;
  daysWithoutOutLogs: number;
}
export interface ISchedule {
  id: number;
  name: string;
  timeIn: string;
  timeOut: string;
  breakIn: string;
  breakOut: string;
  isPremium: boolean;
  timeInFormatted?: string;
  timeOutFormatted?: string;
}
export interface IFillings {
  id: number;
  documentNo: string;
  source: string;
  dateTransaction: string;
  filingStatus: LookUpResponse;
  remarks: string;
}
interface IDeduction {
  code: string;
  absences: number;
  undertime: number;
  tardy: number;
}
interface IHourType {
  regular: number;
  overtime: number;
  nightDifferential: number;
  nightDifferentialOvertime: number;
}
interface IDayType {
  hourType: IHourType;
  type: string;
}
export interface IWorkHour {
  dayType: IDayType;
  deduction: IDeduction;
  leaveSegment: string;
}
export interface IWorkDate {
  date: string;
  schedule: ISchedule;
  workHour: IWorkHour;
  timeRecords: ITimeRecords[];
  filings: IFillings[];
  status: string;
  workStart?: string;
  workEnd?: string;
  totalWorkedHours?: string;
  schedStart?: string;
  schedEnd?: string;
}
export interface ITimeRecords {
  timeInOut: string;
}
