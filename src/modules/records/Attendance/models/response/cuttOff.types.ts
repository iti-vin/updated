import { LookUpResponse } from "@shared/assets/types/Global";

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
export interface IDateRange {
  dateFrom: string;
  dateTo: string;
}
