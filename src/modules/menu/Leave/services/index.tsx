/**
 * @author     Hersvin Fred De La Cruz Labastida
 */

import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";

import { APPROVAL_URL, ATTACHMENT_URL, HR_URL, LEAVE_MANAGEMENT, MAIN_URL, REVIEWAL_URL } from "./url";
import { LeaveResponse, LeaveItems, LeaveLedgerResponse } from "../models/response";
import { LeaveParameterResponse } from "../models/response/leaveParameter";
import { LeaveOptionResponse } from "../models/response/leaveOption";
import { ILeaveBalances } from "../models/response/leaveBalance";
import { BatchResponse } from "@shared/assets/types/Batch";

export const LeaveServices = {
  getAllMyLeave: async (filters?: Record<string, any>): Promise<LeaveResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveResponse>(MAIN_URL, { params });
    return response;
  },

  getAllForReviewalLeave: async (filters?: Record<string, any>): Promise<LeaveResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveResponse>(REVIEWAL_URL, { params });
    return response;
  },

  getAllForApprovalLeave: async (filters?: Record<string, any>): Promise<LeaveResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveResponse>(APPROVAL_URL, { params });
    return response;
  },

  getAllFilingsLeave: async (filters?: Record<string, any>): Promise<LeaveResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveResponse>(HR_URL, { params });
    return response;
  },

  getMyLeaveById: async (id: number, filters?: Record<string, any>): Promise<LeaveItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveItems>(`${MAIN_URL}/${id}`, { params });
    return response;
  },

  getForReviewalLeaveById: async (id: number, filters?: Record<string, any>): Promise<LeaveItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveItems>(`${REVIEWAL_URL}/${id}`, { params });
    return response;
  },

  getForApprovalLeaveById: async (id: number, filters?: Record<string, any>): Promise<LeaveItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveItems>(`${APPROVAL_URL}/${id}`, { params });
    return response;
  },

  getFilingsLeaveById: async (id: number, filters?: Record<string, any>): Promise<LeaveItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveItems>(`${HR_URL}/${id}`, { params });
    return response;
  },

  createNewRequestLeave: async (formData: FormData) => {
    const response = await apiService.post(MAIN_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  createOnBehalfLeave: async (formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/on-behalf`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  updateRequestLeave: async (id: number, formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/update`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  singleCancelLeave: async (id: number, formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/cancel`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  singleEndorseLeave: async (id: number, formData: FormData) => {
    const response = await apiService.post(`${REVIEWAL_URL}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  singleApproveLeave: async (id: number, formData: FormData) => {
    const response = await apiService.post(`${APPROVAL_URL}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  batchCancelLeave: async (formData: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(`${MAIN_URL}/cancel`, formData);
    return response;
  },

  batchEndorseLeave: async (formData: FormData): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(REVIEWAL_URL, formData);
    return response;
  },

  batchApproveLeave: async (formData: FormData): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(APPROVAL_URL, formData);
    return response;
  },

  getMyLeaveLedger: async (filters?: Record<string, any>): Promise<LeaveLedgerResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveLedgerResponse>(`${LEAVE_MANAGEMENT}/me/leave-ledgers`, { params });
    return response;
  },

  getEmployeeLeaveLedger: async (filters?: Record<string, any>): Promise<LeaveLedgerResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveLedgerResponse>(`${LEAVE_MANAGEMENT}/hr/employees/leave-ledgers`, {
      params,
    });
    return response;
  },

  getLeaveParameters: async (filters?: Record<string, any>): Promise<LeaveParameterResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveParameterResponse>(`${LEAVE_MANAGEMENT}/maintenance/leave-parameters`, {
      params,
    });
    return response;
  },

  getLeaveOptions: async (filters?: Record<string, any>): Promise<LeaveOptionResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LeaveOptionResponse>(`${LEAVE_MANAGEMENT}/maintenance/leave-options`, {
      params,
    });
    return response;
  },

  getLeaveBalances: async (): Promise<ILeaveBalances> => {
    const response = await apiService.get<ILeaveBalances>(`dashboard/me/leave-balances`);
    return response;
  },

  getLeaveBalancesById: async (id?: number): Promise<ILeaveBalances> => {
    const response = await apiService.get<ILeaveBalances>(
      `${LEAVE_MANAGEMENT}/hr/employees/leave-balances/on-behalf?ForEmployeeId=${id!}`
    );
    return response;
  },

  getAttachment: (file: string): string => `${ATTACHMENT_URL}/${file}`,
};
