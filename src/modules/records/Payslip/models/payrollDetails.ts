import { LookUpResponse } from "@shared/assets/types/Global";

export interface PayrollDetails {
  id: number;
  guid: string;
  payrollId: number;
  timekeeping: Timekeeping;
  employees: Employees[];
  dateGenerated: string;
}
export interface Timekeeping {
  id: number;
  documentNo: string;
  cutOff: CutOff;
}
export interface CutOff {
  id: number;
  companyId: number;
  branchId: number;
  countryId: number;
  name: string;
  dateRange: DateRange;
  period: LookUpResponse;
  paymentFrequency: LookUpResponse;
  datePayoutSchedule: string;
}
export interface DateRange {
  dateFrom: string;
  dateTime: string;
}
export interface Employees {
  id: number;
  code: string;
  name: string;
  positionLevel: LookUpResponse;
  basicPay: number;
  absence: number;
  undertime: number;
  tardy: number;
  overtime: number;
  ndndot: number;
  holiday: number;
  serviceCharge: number;
  otherEarnings: number;
  grossPay: number;
  ssses: number;
  phicee: number;
  hdmfee: number;
  wispee: number;
  tax: number;
  sssLoan: number;
  hdmfLoan: number;
  otherDeduction: number;
  netPay: number;
  payrollDetails: PayrollDetailsItems[];
  timekeepingDetails: TimekeepingDetails[];
}
export interface TimekeepingDetails {
  id: number;
  timekeepingId: number;
  schedule: LookUpResponse;
  workDate: string;
  actualTimeIn: string;
  actualTimeOut: string;
  leave: Leave;
  deduction: Deduction;
  dayType: DayType;
  dateProcessed: string;
  isProcessed: true;
}
export interface PayrollDetailsItems {
  id: number;
  payrollId: number;
  payrollItem: LookUpResponse;
  description: string;
  workDate: string;
  amount: number;
  rate: number;
  hours: number;
  isDeducted: true;
}
export interface HourType {
  regular: number;
  overtime: number;
  nightDifferential: number;
  nightDifferentialOvertime: number;
}
export interface DayType {
  type: string;
  hourType: HourType;
}
export interface Deduction {
  absences: number;
  undertime: number;
  tardy: number;
}
export interface Leave {
  leave: string;
  count: number;
}
