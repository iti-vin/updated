/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import apiService from "@/services/http";
import {
  MaintenanceBranch,
  MaintenanceLocation,
  OfficialBusinessItems,
  OfficialBusinessResponse,
} from "../models/response";
import { APPROVAL_URL, ATTACHMENT_URL, HR_URL, MAIN_URL, REVIEWAL_URL } from "./url";
import { filtersToParamsQuery } from "@shared/utils/Params";
import { BatchResponse } from "@shared/assets/types/Batch";

export const OfficialBusinessServices = {
  getAllMyOB: async (filters?: Record<string, any>): Promise<OfficialBusinessResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessResponse>(MAIN_URL, { params });
    return response;
  },

  getAllForReviewalOB: async (filters?: Record<string, any>): Promise<OfficialBusinessResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessResponse>(REVIEWAL_URL, { params });
    return response;
  },

  getAllForApprovalOB: async (filters?: Record<string, any>): Promise<OfficialBusinessResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessResponse>(APPROVAL_URL, { params });
    return response;
  },

  getAllForFilingsOB: async (filters?: Record<string, any>): Promise<OfficialBusinessResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessResponse>(HR_URL, { params });
    return response;
  },

  getAllMyOBById: async (id: number, filters?: Record<string, any>): Promise<OfficialBusinessItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessItems>(`${MAIN_URL}/${id}`, { params });
    return response;
  },

  getAllForReviewalOBLById: async (id: number, filters?: Record<string, any>): Promise<OfficialBusinessItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessItems>(`${REVIEWAL_URL}/${id}`, { params });
    return response;
  },

  getAllForApprovalOBById: async (id: number, filters?: Record<string, any>): Promise<OfficialBusinessItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessItems>(`${APPROVAL_URL}/${id}`, { params });
    return response;
  },

  getAllForFilingsOBById: async (id: number, filters?: Record<string, any>): Promise<OfficialBusinessItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OfficialBusinessItems>(`${HR_URL}/${id}`, { params });
    return response;
  },

  createOBRequest: async (formData?: FormData) => {
    const response = await apiService.post(`${MAIN_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  createOBOnBehalf: async (formData?: FormData) => {
    const response = await apiService.post(`/filings/me/official-business/on-behalf`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  updateOBRequest: async (id: number, formData?: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/update`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  singleCancelOB: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/cancel`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleEndorseOB: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${REVIEWAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleApproveOB: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${APPROVAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  batchCancelOB: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(`${MAIN_URL}/cancel`, formData);
    return response;
  },

  batchEndorseOB: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(`${REVIEWAL_URL}`, formData);
    return response;
  },

  batchApproveOB: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(`${APPROVAL_URL}`, formData);
    return response;
  },

  getAllBranch: async (id: string): Promise<MaintenanceBranch> => {
    return await apiService.get<MaintenanceBranch>(`/maintenance/branches?Location=${id}`);
  },

  getAllLocation: async (): Promise<MaintenanceLocation> => {
    return await apiService.get<MaintenanceLocation>("/maintenance/locations");
  },
  getAttachment: (file: string): string => `${ATTACHMENT_URL}/${file}`,
};
