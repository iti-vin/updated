import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { DESIGNATION_URL } from "./urls";

export interface DesignationItems extends LookUpResponse {
  guid: string;
}

export interface DesignationResponse extends Response {
  items: DesignationItems[];
}

export const poaitionItemValues: DesignationItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const DesignationResponse: DesignationResponse = {
  items: [poaitionItemValues],
  ...ResponseValues,
};

export const fetchDesignationList = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<DesignationResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }

  return await apiService.get<DesignationResponse>(DESIGNATION_URL, { params });
};
