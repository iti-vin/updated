import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { SECTION_URL } from "./urls";

export interface SectionItems extends LookUpResponse {
  guid: string;
}

export interface SectionResponse extends Response {
  items: SectionItems[];
}

export const sectionItemValues: SectionItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const sectionResponse: SectionResponse = {
  items: [sectionItemValues],
  ...ResponseValues,
};

export const fetchSectionList = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<SectionResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }

  return await apiService.get<SectionResponse>(SECTION_URL, { params });
};
