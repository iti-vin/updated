/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";

import { BatchMissedLogI } from "../assets/types";
import { MissedLogItems, MissedLogResponse } from "../models/response";
import { APPROVAL_URL, ATTACHMENT_URL, HR_URL, MAIN_URL, REVIEWAL_URL } from "./url";

export const MissedLogServices = {
  getAllMyMissedLog: async (filters?: Record<string, any>): Promise<MissedLogResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogResponse>(`${MAIN_URL}`, { params });
    return response;
  },

  getAllForReviewalML: async (filters?: Record<string, any>): Promise<MissedLogResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogResponse>(`${REVIEWAL_URL}`, { params });
    return response;
  },

  getAllForApprovalML: async (filters?: Record<string, any>): Promise<MissedLogResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogResponse>(`${APPROVAL_URL}`, { params });
    return response;
  },

  getAllForFilingsML: async (filters?: Record<string, any>): Promise<MissedLogResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogResponse>(`${HR_URL}`, { params });
    return response;
  },

  getAllMyMissedLogById: async (id: number, filters?: Record<string, any>): Promise<MissedLogItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogItems>(`${MAIN_URL}/${id}`, { params });
    return response;
  },

  getAllForReviewalMLById: async (id: number, filters?: Record<string, any>): Promise<MissedLogItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogItems>(`${REVIEWAL_URL}/${id}`, { params });
    return response;
  },

  getAllForApprovalMLById: async (id: number, filters?: Record<string, any>): Promise<MissedLogItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogItems>(`${APPROVAL_URL}/${id}`, { params });
    return response;
  },

  getAllForFilingsMLById: async (id: number, filters?: Record<string, any>): Promise<MissedLogItems> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<MissedLogItems>(`${HR_URL}/${id}`, { params });
    return response;
  },

  createMissedLogRequest: async (formData: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  createMLFilingOnBehalf: async (formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/on-behalf`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  updateMissedLogRequest: async (id: number, formData: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/update`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  cancelMissedLogRequest: async (id: number, formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/cancel`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  singleEndorseMissedLog: async (id: number, formData: Record<string, any>) => {
    const response = await apiService.post(`${REVIEWAL_URL}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  singleApproveMissedLog: async (id: number, formData: Record<string, any>) => {
    const response = await apiService.post(`${APPROVAL_URL}/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },

  batchCancelMissedLog: async (formData: Record<string, any>): Promise<BatchMissedLogI> => {
    const response = await apiService.post<BatchMissedLogI>(`${MAIN_URL}/cancel`, formData);
    return response;
  },

  batchApproveMissedLog: async (formData: Record<string, any>): Promise<BatchMissedLogI> => {
    const response = await apiService.post<BatchMissedLogI>(`${APPROVAL_URL}`, formData);
    return response;
  },

  batchEndorseMissedLog: async (formData: Record<string, any>): Promise<BatchMissedLogI> => {
    const response = await apiService.post<BatchMissedLogI>(`${REVIEWAL_URL}`, formData);
    return response;
  },
  getAttachment: (file: string): string => `${ATTACHMENT_URL}/${file}`,
};
