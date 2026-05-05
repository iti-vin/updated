/**
 * @version    HRDOFFNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { filtersToParamsQuery } from "@shared/utils/Params";
import apiService from "@/services/http";
import { APPROVAL_URL, ATTACHMENT_URL, HR_URL, MAIN_URL, REVIEWAL_URL } from "./url";
import { OffsetItems, OffsetResponse, SuggestedOffsetDate } from "../models/response";
import { BatchResponse } from "@shared/assets/types/Batch";

export const OffsetServices = {
  getAllMyOFF: async (filters?: Record<string, any>): Promise<OffsetResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OffsetResponse>(MAIN_URL, { params });
    return response;
  },

  getAllForApprovalOFF: async (filters?: Record<string, any>): Promise<OffsetResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OffsetResponse>(APPROVAL_URL, { params });
    return response;
  },

  getAllForReviewalOFF: async (filters?: Record<string, any>): Promise<OffsetResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OffsetResponse>(REVIEWAL_URL, { params });
    return response;
  },

  getAllFilingsOFF: async (filters?: Record<string, any>): Promise<OffsetResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OffsetResponse>(HR_URL, { params });
    return response;
  },

  getSuggestOFFDate: async (): Promise<SuggestedOffsetDate> => {
    const response = await apiService.get<SuggestedOffsetDate>(`${MAIN_URL}/suggested-offset-date`);
    return response;
  },

  getSuggestOFFDateByEmployeeId: async (employeeId: number): Promise<SuggestedOffsetDate> => {
    const response = await apiService.get<SuggestedOffsetDate>(
      `${MAIN_URL}/on-behalf/suggested-offset-date?ForEmployee=${employeeId}`
    );
    return response;
  },

  getMyOFFById: async (id: number): Promise<OffsetItems> => {
    const response = await apiService.get<OffsetItems>(`${MAIN_URL}/${id}`);
    return response;
  },

  getReviewalOFFById: async (id: number): Promise<OffsetItems> => {
    const response = await apiService.get<OffsetItems>(`${REVIEWAL_URL}/${id}`);
    return response;
  },

  getApprovalOFFById: async (id: number): Promise<OffsetItems> => {
    const response = await apiService.get<OffsetItems>(`${APPROVAL_URL}/${id}`);
    return response;
  },

  getAllFilingsOFFById: async (id: number): Promise<OffsetItems> => {
    const response = await apiService.get<OffsetItems>(`${HR_URL}/${id}`);
    return response;
  },

  createOFFFileOnBehalf: async (formData: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/on-behalf`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  },

  createOFFRequest: async (formData: FormData) => {
    const response = await apiService.post(MAIN_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  },

  updateOFFRequest: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/update`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleCancelOFF: async (id: number, formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/cancel`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleEndorseOFF: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${REVIEWAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleApproveOFF: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${APPROVAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  batchCancelOFF: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(`${MAIN_URL}/cancel`, formData);
    return response;
  },

  batchEndorseOFF: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(REVIEWAL_URL, formData);
    return response;
  },

  batchApproveOFF: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(APPROVAL_URL, formData);
    return response;
  },

  getFlexibleSchedules: async (formData: Record<string, any>, date?: Record<string, any>) => {
    const params = filtersToParamsQuery(date);
    const response = await apiService.post("/schedules/me/flexible-schedule", formData, { params });
    return response;
  },

  getProcessedSchedules: async (date?: Record<string, any>): Promise<any> => {
    const params = filtersToParamsQuery(date);
    const response = await apiService.get<any>("/schedules/me/processed-schedule", { params });
    return response;
  },

  getTimeRecords: async (date: Record<string, any>) => {
    const params = filtersToParamsQuery(date);
    const response = await apiService.get("/employee-management/me/time-records/processed-time-records", { params });
    return response;
  },
  getAttachment: (file: string): string => `${ATTACHMENT_URL}/${file}`,
};
