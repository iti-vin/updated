import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";

export interface PayrollItems extends LookUpResponse {
  guid: string;
}

export interface PayrollListResponse extends Response {
  items: PayrollItems[];
}

export const PayrollValues: PayrollItems = {
  ...LookUpResponseValues,
  guid: "",
};

export const PayrollListValues: PayrollListResponse = {
  ...ResponseValues,
  items: [PayrollValues],
};

export const usefetchPayrollList = async (
  page: number,
  filterType?: string,
  search?: string
): Promise<PayrollListResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (filterType && search) {
    params[filterType] = search;
  }

  const response = await apiService.get<PayrollListResponse>("payroll-management/lookups/payroll-items", { params });
  return response;
};
