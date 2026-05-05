import { filtersToParamsQuery } from "@shared/utils/Params";
import { PayrollProcessingItems, PayrollProcessingResponse } from "../models/response/PayrollProcessing";
import apiService from "@/services/http";
import { MAIN_URL } from "./url";
import { NewRecordPayrollProcessFormInterface } from "@shared/hooks/useForm/ProcessPayroll";

export const PayrollProcessingServices = {
  getAllPayrolls: async (filters?: Record<string, any>): Promise<PayrollProcessingResponse> => {
    const params = filtersToParamsQuery(filters);
    return await apiService.get<PayrollProcessingResponse>(`${MAIN_URL}`, { params });
  },
  getAllPayrollById: async (id: number): Promise<PayrollProcessingItems> => {
    return await apiService.get<PayrollProcessingItems>(`${MAIN_URL}/${id}`);
  },

  createNewPayroll: async (data: NewRecordPayrollProcessFormInterface) => {
    return await apiService.post(MAIN_URL, data);
  },
};
