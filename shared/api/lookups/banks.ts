import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { BANKS_URL } from "./urls";

export interface BankResponse extends Response {
  items: BankItems[];
}

export interface BankItems extends LookUpResponse {
  guid: string;
}

export const bankItemValues: BankItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const bankValues: BankResponse = {
  items: [bankItemValues],
  ...ResponseValues,
};

export const fetchBank = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<BankResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }
  return await apiService.get<BankResponse>(BANKS_URL, { params });
};
