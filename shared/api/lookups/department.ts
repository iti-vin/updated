import { Response } from "@shared/assets/types/Global";
import apiService from "@/services/http";
import { useQuery } from "@tanstack/react-query";

export interface DepartmentListResponse extends Response {
  items: Department[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface Department {
  id: number;
  code?: string;
  guid?: string;
  name: string;
  description?: string;
}

export const fetchDepartmentList = async (
  page: number,
  pageSize?: number,

  filterType?: string,
  search?: string,
  linkValue?: number | null
): Promise<DepartmentListResponse> => {
  const params: Record<string, any> = {};
  if (page && page > -1) params.Page = page;

  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) params[filterType] = search;
  if (linkValue) params.LinkValue = linkValue;

  const response = await apiService.get<DepartmentListResponse>(`/maintenance/departments`, { params });
  return response;
};

export const fetchDepartmentById = async (id: number): Promise<Department | null> => {
  const response = await apiService.get<DepartmentListResponse>(`/maintenance/departments`, {
    params: { LinkValue: id, PageSize: 1 },
  });
  return response.items[0] ?? null;
};

export const useDepartmentByIdQuery = (id: number) => {
  return useQuery<Department | null>({
    queryKey: ["department_id", id],
    queryFn: () => fetchDepartmentById(id),
    enabled: !!id,
  });
};
