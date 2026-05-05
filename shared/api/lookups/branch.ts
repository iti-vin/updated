import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response } from "@shared/assets/types/Global";
import { useQuery } from "@tanstack/react-query";
import { create } from "zustand";

export interface BranchListResponse extends Response {
  items: BranchItems[];
}

export interface BranchItems {
  id: number;
  guid: string;
  code: string;
  companyId: number;
  name: string;
  description: string;
  location: LookUpResponse;
  coordinates: Coordinates;
  radius: number;
  area: LookUpResponse;
  isActive: boolean;
}

interface Coordinates {
  longitude: number;
  latitude: number;
}

const CoordinatesValues: Coordinates = {
  longitude: 0,
  latitude: 0,
};

export const BranchItemsValues: BranchItems = {
  id: 0,
  guid: "",
  code: "",
  companyId: 0,
  name: "",
  description: "",
  location: LookUpResponseValues,
  coordinates: CoordinatesValues,
  radius: 0,
  area: LookUpResponseValues,
  isActive: false,
};

export const fetchBranchOptions = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<BranchListResponse> => {
  const params: Record<string, any> = {};
  if (page && page > -1) params.Page = page;

  if (pageSize && pageSize > 0) params.PageSize = pageSize;

  if (filterType && search) {
    params[filterType] = search;
  }
  return await apiService.get<BranchListResponse>(`/maintenance/branches`, { params });
};

export const fetchBranchByID = async (id: number): Promise<BranchItems> => {
  return await apiService.get<BranchItems>(`/maintenance/branches/${id}`);
};

export const useBranchByIdQuery = (id: number) => {
  return useQuery<BranchItems | null>({
    queryKey: ["branch_id", id],
    queryFn: () => fetchBranchByID(id),
    enabled: !!id,
  });
};

// Branch States
export interface BranchStateProps {
  branchIds: number[];
  setBranchIds(branch: number[]): void;
  selectedBranches: BranchItems[];
  setSelectedBranches(branches: BranchItems[]): void;
  selectedBranch: BranchIdName[];
  setSelectedBranch(branch: BranchIdName[]): void;
}

export type BranchIdName = {
  id: number;
  name: string;
};

export const useBranchStore = create<BranchStateProps>((set) => ({
  branchIds: [],
  setBranchIds: (branch: number[]) => set({ branchIds: branch }),
  selectedBranches: [],
  setSelectedBranches: (branches: BranchItems[]) => set({ selectedBranches: branches }),
  selectedBranch: [],
  setSelectedBranch: (branches: BranchIdName[]) => set({ selectedBranch: branches }),
}));
