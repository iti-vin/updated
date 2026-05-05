export interface CutOffPeriodResponse {
  items: Items[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface Items {
  id: number;
  code?: string;
  guid?: string;
  companyId?: number;
  branchId?: number;
  name: string;
  description?: string;
  dateRange?: DateRange;
  datePayoutSchedule?: string;
  period?: LookUpResponse;
  paymentFrequency?: LookUpResponse;
  payrollGroup?: LookUpResponse;
  isActive?: boolean;
}
interface DateRange {
  dateFrom: string;
  dateTo: string;
}

interface LookUpResponse {
  id: number;
  name: string;
}
