import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { ACCOUNT_TYPES } from "./urls";

export interface AccountTypeResponse extends Response {
  items: AccountTypeItems[];
}

export interface AccountTypeItems extends LookUpResponse {
  guid: string;
}

export const accountTypeItemValues: AccountTypeItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const accountTypeValues: AccountTypeResponse = {
  items: [accountTypeItemValues],
  ...ResponseValues,
};

export const fetchAccountType = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<AccountTypeResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }
  return await apiService.get<AccountTypeResponse>(ACCOUNT_TYPES, { params });
};
