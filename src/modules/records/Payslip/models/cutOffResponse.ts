import { LookUpResponse } from "@shared/assets/types/Global";

export interface ICutOffRequest {
  paymentFrequencyId: number;
  date: string;
  payrollGroup?: number;
}
export interface ICutOffResponse {
  id: number;
  code: string;
  guid: string;
  companyId: number;
  branchId: number;
  name: string;
  description: string;
  dateRange: IDateRange;
  period: LookUpResponse;
  paymentFrequency: LookUpResponse;
}
interface IDateRange {
  dateFrom: string;
  dateTo: string;
}
