import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { POSITION_GROUP_URL } from "./urls";

export interface PositionGroupItems extends LookUpResponse {
  guid: string;
}

export interface PositionGroupResponse extends Response {
  items: PositionGroupItems[];
}

export const poaitionItemValues: PositionGroupItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const PositionGroupResponse: PositionGroupResponse = {
  items: [poaitionItemValues],
  ...ResponseValues,
};

export const fetchPositionGroupList = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<PositionGroupResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }

  return await apiService.get<PositionGroupResponse>(POSITION_GROUP_URL, { params });
};
