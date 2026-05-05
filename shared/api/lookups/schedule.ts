import { LookUpResponse, Response } from "@shared/assets/types/Global";
import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";

export interface SchedulesListResponse extends Response {
  items: Schedules[];
}

export interface Schedules {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
  timeIn: string;
  timeOut: string;
  breakIn: string;
  breakOut: string;
  shiftType: LookUpResponse;
  shiftHours: number;
  isRestDay: boolean;
}

export const fetchSchedules = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<SchedulesListResponse> => {
  const params: Record<string, any> = {};
  if (page && page > -1) params.Page = page;

  if (pageSize && pageSize > 0) params.PageSize = pageSize;

  if (filterType && search) {
    params[filterType] = search;
  }
  const response = await apiService.get<SchedulesListResponse>(`/maintenance/schedules`, { params });
  return response;
};

export const getSchedule = async (filters: Record<string, any>): Promise<SchedulesListResponse> => {
  const params = filtersToParamsQuery(filters);
  const response = await apiService.get<SchedulesListResponse>(`/maintenance/schedules`, { params });
  return response;
};
