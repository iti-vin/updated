import { LookUpResponse } from "@shared/assets/types/Global";

export interface PayrollReport {
  items: Items[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface Items {
  id: number;
  guid: string;
  payrollId: number;
  timekeeping: Timekeeping;
  employees: Employees[];
  dateGenerated: string;
}
export interface Employees {
  id: number;
  code: number;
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
  payrollDetails: [];
  timekeepingDetails: [];
}
export interface DateRange {
  dateFrom: string;
  dateTime: string;
}
export interface CutOff {
  id: number;
  companyId: number;
  branchId: number;
  countryId: number;
  name: string;
  dateRange: DateRange;
  period: LookUpResponse;
  paymentFrequency: string;
  datePayoutSchedule: string;
}
export interface Timekeeping {
  id: number;
  documentNo: string;
  cutOff: CutOff;
}
