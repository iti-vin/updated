import apiService from "@/services/http";
import { Response } from "@shared/assets/types/Global";

export interface DivisionListResponse extends Response {
  items: DivisionItems[];
}

export interface DivisionItems {
  id: number;
  code?: string;
  guid?: string;
  name: string;
  description?: string;
}

export const fetchDivisionOptions = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string,
  linkValue?: number | null
): Promise<DivisionListResponse> => {
  const params: Record<string, any> = {};
  if (page && page > -1) params.Page = page;

  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }
  if (linkValue) {
    params.LinkValue = linkValue;
  }
  const response = await apiService.get<DivisionListResponse>(`/maintenance/divisions`, { params });
  return response;
};
