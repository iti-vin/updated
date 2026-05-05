import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { CURRENCIES_URL } from "./urls";

export interface CurrenciesResponse extends Response {
  items: CurrencyItems[];
}

export interface CurrencyItems extends LookUpResponse {
  guid: string;
}

export const currencyItemValues: CurrencyItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const currencyValues: CurrenciesResponse = {
  items: [currencyItemValues],
  ...ResponseValues,
};

export const fetchCurrency = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<CurrenciesResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }
  return await apiService.get<CurrenciesResponse>(CURRENCIES_URL, { params });
};
