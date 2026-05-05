import { filtersToParamsQuery } from "@shared/utils/Params";
import { PayrollDisbursementItems, PayrollDisbursementResponse } from "../models/response/PayrollDisbursement";
import apiService from "@/services/http";
import { MAIN_URL } from "./url";
import { NewRecordPayrollProcessFormInterface } from "@shared/hooks/useForm/ProcessPayroll";

export const PayrollProcessingServices = {
  getAllPayrolls: async (filters?: Record<string, any>): Promise<PayrollDisbursementResponse> => {
    const params = filtersToParamsQuery(filters);
    return await apiService.get<PayrollDisbursementResponse>(`${MAIN_URL}`, { params });
  },
  getAllPayrollById: async (id: number): Promise<PayrollDisbursementItems> => {
    return await apiService.get<PayrollDisbursementItems>(`${MAIN_URL}/${id}`);
  },

  createNewPayroll: async (data: NewRecordPayrollProcessFormInterface) => {
    return await apiService.post(MAIN_URL, data);
  },
};
