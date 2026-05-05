import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";
import { PayrollDetails } from "../models/payrollDetails";
import {
  COMPANY,
  CUT_OFF,
  EMPLOYEE_WORK_INFORMATION,
  JSON_BASE_URL,
  JSON_THIRTEENTH_MONTH_DETAILS,
  PAYROLL_DETAILS,
  PAYROLL_REPORT,
} from "./urls";
import { PayrollReport } from "../models/payrollReport";
import { ThirteenthMonth } from "../models/thirteenthMonthDetails";
import { IEmployeeWorkInformation } from "../models/employeeWorkInformation";
import { ICutOffResponse } from "../models/cutOffResponse";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ICompanyResponse } from "../models/company";
import { useProfileQuery } from "@shared/api/lookups";

export const PayrollServices = {
  getPayrollReport: async (filters?: Record<string, any>): Promise<PayrollReport> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<PayrollReport>(PAYROLL_REPORT, { params });
    return response;
  },

  getPayrollDetails: async (id: number): Promise<PayrollDetails> => {
    const response = await apiService.get<PayrollDetails>(`${PAYROLL_REPORT}/${id}/${PAYROLL_DETAILS}`);
    return response;
  },

  getEmployeeWorkInformation: async (): Promise<IEmployeeWorkInformation> => {
    const response = await apiService.get<IEmployeeWorkInformation>(EMPLOYEE_WORK_INFORMATION);
    return response;
  },

  getJsonThirteenthMonthDetails: async (): Promise<ThirteenthMonth> => {
    const response = await fetch(`${JSON_BASE_URL}/${JSON_THIRTEENTH_MONTH_DETAILS}`);
    if (!response.ok) {
      throw new Error("Failed to fetch thirteenth month details");
    }
    return response.json() as Promise<ThirteenthMonth>;
  },
  getCutOff: async (): Promise<ICutOffResponse> => {
    const today = new Date();
    const { data } = useProfileQuery();

    const payroll = data?.recordInformation.payrollInformation;

    const payload = {
      date: DateTimeUtils.dateDashToDefault(today.toISOString().split("T")[0]),
      paymentFrequencyId: payroll?.paymentFrequency.id || 0,
      payrollGroupId: payroll?.payrollGroup.id || 0,
    };

    return apiService.post<ICutOffResponse>(CUT_OFF, payload);
  },
  getCompany: async (workInformation: IEmployeeWorkInformation): Promise<ICompanyResponse> => {
    const params = { code: workInformation.workInformation.company.code };
    return apiService.get<ICompanyResponse>(COMPANY, { params });
  },
};
