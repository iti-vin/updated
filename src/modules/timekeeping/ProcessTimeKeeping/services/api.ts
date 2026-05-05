/**
 * @version    HRDOFFNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { filtersToParamsQuery } from "@shared/utils/Params";
import apiService from "@/services/http";
import { ProcessTkResponse } from "../models/response";
import { IEmployeeWorkInformation } from "@/modules/records/Payslip/models/employeeWorkInformation";
import { CANCEL_RECORD, MAIN_URL, UPDATE_RECORD, VERIFY_RECORD, WORK_INFORMATION } from "./url";

interface Props {
  id?: number;
  formData: FormData;
}
export const ProcessTkServices = {
  getEmployeeWorkInformation: async (): Promise<IEmployeeWorkInformation> => {
    return await apiService.get<IEmployeeWorkInformation>(WORK_INFORMATION);
  },

  getAllProcessTk: async (filters?: Record<string, any>): Promise<ProcessTkResponse> => {
    const params = filtersToParamsQuery(filters);
    return await apiService.get<ProcessTkResponse>(MAIN_URL, { params });
  },

  getbyIdProcessTk: async (id: number): Promise<ProcessTkResponse> => {
    return await apiService.get<ProcessTkResponse>(`${MAIN_URL}/${id}`);
  },

  useVerifyProcessTk: async ({ id, formData }: Props): Promise<ProcessTkResponse> => {
    return await apiService.post<ProcessTkResponse>(`${MAIN_URL}/${id}/${VERIFY_RECORD}`, formData);
  },

  useCancelProcessTk: async ({ id, formData }: Props): Promise<ProcessTkResponse> => {
    return await apiService.post<ProcessTkResponse>(`${MAIN_URL}/${id}/${CANCEL_RECORD}`, formData);
  },

  useUpdateProcessTk: async ({ id, formData }: Props): Promise<ProcessTkResponse> => {
    return await apiService.post<ProcessTkResponse>(`${MAIN_URL}/${id}/${UPDATE_RECORD}`, formData);
  },

  createProcessTk: async (formData: Record<string, any>) => {
    return await apiService.post(MAIN_URL, formData);
  },
};
