import apiService from "@/services/http";
export interface LocationItems {
  id: number;
  code?: string;
  guid?: string;
  name: string;
  description?: string;
}

export interface MaintenanceLocation {
  items: LocationItems[];
  total: number;
}

export const LocationValues: LocationItems = {
  id: 0,
  code: "",
  name: "",
  guid: "",
  description: "",
};

export interface LocationResponse {
  items: LocationItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export const fetchLocationOptions = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<LocationResponse> => {
  const params: Record<string, any> = {};
  if (page && page > -1) params.Page = page;

  if (pageSize && pageSize > 0) params.PageSize = pageSize;

  if (filterType && search) {
    params[filterType] = search;
  }
  const response = await apiService.get<LocationResponse>(`/maintenance/locations`, { params });
  return response;
};
