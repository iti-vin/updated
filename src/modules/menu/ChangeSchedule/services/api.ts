/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { filtersToParamsQuery } from "@shared/utils/Params";
import { ChangeSchedule, CosItems } from "../models/response";
import apiService from "@/services/http";
import { APPROVAL_URL, ATTACHMENT_URL, COS_HR_URL, MAIN_URL, REVIEWAL_URL } from "./url";
import { BatchResponse } from "@shared/assets/types/Batch";

export const CosServices = {
  getAllMyCOS: async (filters?: Record<string, any>): Promise<ChangeSchedule> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<ChangeSchedule>(MAIN_URL, { params });
    return response;
  },

  getAllCosReviewal: async (filters?: Record<string, any>): Promise<ChangeSchedule> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<ChangeSchedule>(REVIEWAL_URL, { params });
    return response;
  },

  getAllCosApproval: async (filters?: Record<string, any>): Promise<ChangeSchedule> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<ChangeSchedule>(APPROVAL_URL, { params });
    return response;
  },

  getMyCOSById: async (id: number | string): Promise<CosItems> => {
    const response = await apiService.get<CosItems>(`${MAIN_URL}/${id}`);
    return response;
  },

  getReviewalCOSById: async (id: number): Promise<CosItems> => {
    const response = await apiService.get<CosItems>(`${REVIEWAL_URL}/${id}`);
    return response;
  },

  getApprovalCOSById: async (id: number): Promise<CosItems> => {
    const response = await apiService.get<CosItems>(`${APPROVAL_URL}/${id}`);
    return response;
  },

  createCOSRequest: async (formData: Record<string, any>) => {
    const response = await apiService.post(MAIN_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  createCOSOnBehalf: async (formData: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/on-behalf`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  },

  updateCOSRequest: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/update`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleCancelCOS: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${MAIN_URL}/${id}/cancel`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleEndorseCOS: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${REVIEWAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  singleApproveCOS: async (id: number, formData?: Record<string, any>) => {
    const response = await apiService.post(`${APPROVAL_URL}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  },

  batchCancelCOS: (formData: FormData) => apiService.post<BatchResponse>(`${MAIN_URL}/cancel`, formData),

  batchEndorseCOS: (formData: FormData) => apiService.post<BatchResponse>(REVIEWAL_URL, formData),

  batchApproveCOS: (formData: FormData) => apiService.post<BatchResponse>(APPROVAL_URL, formData),

  getAttachment: (file: string): string => `${ATTACHMENT_URL}/${file}`,

  getCosAllFiling: async (filters?: Record<string, ChangeSchedule>): Promise<ChangeSchedule> => {
    const params = filtersToParamsQuery(filters);
    return await apiService.get<ChangeSchedule>(`${COS_HR_URL}`, { params });
  },

  getCosAllForFilingById: async (id: number, filters?: Record<string, ChangeSchedule>): Promise<CosItems> => {
    const params = filtersToParamsQuery(filters);
    return await apiService.get<CosItems>(`${COS_HR_URL}/${id}`, { params });
  },

  getFileAttachment: async (rawAttachment: string | any[]): Promise<File[]> => {
    if (!rawAttachment) return [];

    let attachments: any[] = [];

    try {
      attachments = typeof rawAttachment === "string" ? JSON.parse(rawAttachment) : rawAttachment;
    } catch {
      return [];
    }

    if (!Array.isArray(attachments) || attachments.length === 0) {
      return [];
    }

    const loadedFiles = await Promise.all(
      attachments.map(async (file: any) => {
        try {
          const response = await fetch(`${ATTACHMENT_URL}/Upload/COS/${file.path}`);

          if (!response.ok) return null;

          const blob = await response.blob();

          return new File([blob], file.name, {
            type: blob.type || "application/pdf",
          });
        } catch {
          return null;
        }
      })
    );

    return loadedFiles.filter(Boolean) as File[];
  },

  getMyRequestDateField: () => apiService.get<ChangeSchedule>(MAIN_URL),

  getAllRequestDateFiledEmployee: () => apiService.get<ChangeSchedule>(COS_HR_URL),
};
