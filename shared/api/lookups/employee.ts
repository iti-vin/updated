import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues } from "@shared/assets/types/Global";

// ===== EMPLOYEES =====
export interface Employee {
  id: number;
  code?: string;
  name: string;
  // companyId?: number;
  // branchId?: number;
  // departmentId?: number;
  // designation?: number;
  company?: {
    email: string;
    id: number;
    code: string;
    name: string;
    branch: LookUpResponse;
    division: LookUpResponse;
    department: LookUpResponse;
    designation: LookUpResponse;
    section: LookUpResponse;
    position: LookUpResponse;
  };

  // Additional
  reviewer?: { id: number; name: string };
  approver?: { id: number; name: string };
  hasExisting?: boolean;
  scheduler?: { id: number; name: string };
  previousScheduler?: { id: number; name: string };
  previousReviewer?: { id: number; name: string };
  previousApprover?: { id: number; name: string };
}

export interface EmployeeListResponse {
  items: Employee[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export const EmployeeValues: Employee = {
  id: 0,
  code: "",
  name: "",
  company: {
    id: 0,
    code: "",
    name: "",
    email: "",
    branch: LookUpResponseValues,
    department: LookUpResponseValues,
    designation: LookUpResponseValues,
    position: LookUpResponseValues,
    division: LookUpResponseValues,
    section: LookUpResponseValues,
  },
};

export const EmployeeListValues: EmployeeListResponse = {
  items: [EmployeeValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

export const fetchEmployeeList = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<EmployeeListResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }

  const response = await apiService.get<EmployeeListResponse>("/employee-management/lookups/employees", { params });
  return response;
};

export interface EmployeeStateProps {}
