/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { filtersToParamsQuery } from "@shared/utils/Params";
import { CTOItems, CTOResponse } from "../models/response";
import apiService from "@/services/http";
import { APPROVAL_URL, ATTACHMENT_URL, HR_URL, MAIN_URL, REVIEWAL_URL } from "./url";
import { OffsetResponse } from "../../Offset/models/response";
import { BatchResponse } from "@shared/assets/types/Batch";

export const CTOServices = {
  getAllMyCTO: async (filters?: Record<string, any>): Promise<CTOResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<CTOResponse>(MAIN_URL, { params });
    return response;
  },

  getAllForApprovalCTO: async (filters?: Record<string, any>): Promise<CTOResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<CTOResponse>(APPROVAL_URL, { params });
    return response;
  },

  getAllForReviewalCTO: async (filters?: Record<string, any>): Promise<CTOResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<CTOResponse>(REVIEWAL_URL, { params });
    return response;
  },

  getAllFilingsCTO: async (filters?: Record<string, any>): Promise<CTOResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<CTOResponse>(HR_URL, { params });
    return response;
  },

  getMyCTOById: async (id: number | string): Promise<CTOItems> => {
    const response = await apiService.get<CTOItems>(`${MAIN_URL}/${id}`);
    return response;
  },

  getReviewalCTOById: async (id: number): Promise<CTOItems> => {
    const response = await apiService.get<CTOItems>(`${REVIEWAL_URL}/${id}`);
    return response;
  },

  getApprovalCTOById: async (id: number): Promise<CTOItems> => {
    const response = await apiService.get<CTOItems>(`${APPROVAL_URL}/${id}`);
    return response;
  },

  getAllFilingsCTOById: async (id: number): Promise<CTOItems> => {
    const response = await apiService.get<CTOItems>(`${HR_URL}/${id}`);
    return response;
  },

  getCTOCredits: async (filters?: Record<string, any>): Promise<OffsetResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OffsetResponse>(`/employees/offset-filings`, { params });
    return response;
  },

  getCTOCreditsById: async (id: number, filters?: Record<string, any>): Promise<OffsetResponse> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<OffsetResponse>(`/hr/employees/${id}/offset-filings`, { params });
    return response;
  },

  createCTORequest: async (formData: FormData) => {
    const response = await apiService.post(MAIN_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  },

  createFilingOnBehalf: async (formData: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/on-behalf`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  },

  updateCTORequest: async (id: number, formData?: FormData) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/update`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleCancelCTO: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/cancel`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleEndorseCTO: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${REVIEWAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleApproveCTO: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${APPROVAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  batchCancelCTO: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(`${MAIN_URL}/cancel`, formData);
    return response;
  },

  batchEndorseCTO: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(REVIEWAL_URL, formData);
    return response;
  },

  batchApproveCTO: async (formData?: Record<string, any>): Promise<BatchResponse> => {
    const response = await apiService.post<BatchResponse>(APPROVAL_URL, formData);
    return response;
  },
  getAttachment: (file: string): string => `${ATTACHMENT_URL}/${file}`,
};
