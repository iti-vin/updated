import apiService from "@/services/http";
import { DateRangeType, DateRangeTypeValues, LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

export interface GetAllCutoffResponse {
  items: CutoffPeriodItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface CutoffPeriodItems {
  id: number;
  code?: string;
  guid?: string;
  companyId?: number;
  branchId?: number;
  name: string;
  description?: string;
  dateRange?: DateRangeType;
  datePayoutSchedule?: string;
  period: LookUpResponse;
  paymentFrequency: LookUpResponse;
  payrollGroup?: LookUpResponse;
  isActive?: boolean;
}

export const CutoffPeriodItemsValues: CutoffPeriodItems = {
  id: 0,
  code: "",
  guid: "",
  companyId: 0,
  branchId: 0,
  name: "",
  description: "",
  dateRange: DateRangeTypeValues,
  datePayoutSchedule: "",
  period: LookUpResponseValues,
  paymentFrequency: LookUpResponseValues,
  payrollGroup: LookUpResponseValues,
  isActive: false,
};

export const GetAllCutoffValues: GetAllCutoffResponse = {
  items: [CutoffPeriodItemsValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

export const fetchAllCutofPeriodList = async (
  page: number,
  filterType?: string,
  search?: string
): Promise<GetAllCutoffResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page;
  if (filterType && search) {
    params[filterType] = search;
  }

  const response = await apiService.get<GetAllCutoffResponse>("maintenance/cut-offs", { params });
  return response;
};
