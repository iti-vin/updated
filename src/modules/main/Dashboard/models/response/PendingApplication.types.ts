import { LookUpResponse } from "@shared/assets/types/Global";

export interface IPendingApplication {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  pendingApplications: IPendingApplicationsItems[];
  totalCount: number;
}
export interface ITimeRange {
  timeIn: string;
  timeOut: string;
}
export interface IDateRange {
  dateFrom: string;
  dateTo: string;
}
export interface IPendingApplicationsItems {
  applicationType: string;
  dateRange: IDateRange;
  timeRange: ITimeRange;
  dateTransaction: string;
  documentNo: string;
  filingStatus: LookUpResponse;
}
