import apiService from "@/services/http";
import { LookUpResponse } from "@shared/assets/types/Global";

// ===== LEAVE OPTIONS =====
export interface LeaveOption {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
  amount: string;
}

export interface LeaveOptionListResponse {
  items: LeaveOption[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export const fetchLeaveOptions = async (): Promise<LeaveOptionListResponse> => {
  const response = await apiService.get<LeaveOptionListResponse>("/leave-management/maintenance/leave-options");
  return response;
};

// ===== LEAVE PARAMETERS =====
export interface LeaveParameter {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
}

export interface LeaveParameterListResponse {
  items: LeaveParameter[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export const fetchLeaveParameters = async (): Promise<LeaveParameterListResponse> => {
  const response = await apiService.get<LeaveParameterListResponse>("/leave-management/maintenance/leave-parameters");
  return response;
};

export interface LeaveLedgerEntries {
  id: number;
  guid: string;
  leaveParameter: LookUpResponse;
  dateTransaction: string;
  source: string;
  documentNo: string;
  debit: number;
  credit: number;
  particulars: string;
  businessYear: string;
}

export interface LeaveLedgerListResponse {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  entries: LeaveLedgerEntries[];
  dateTransaction: string;
}

export const fetchLeaveLedgers = async (id?: number, year?: number): Promise<LeaveLedgerListResponse> => {
  const response = await apiService.get<LeaveLedgerListResponse>("leave-management/me/leave-ledgers", {
    params: { LeaveParameterId: id, BusinessYear: year },
  });
  return response;
};
