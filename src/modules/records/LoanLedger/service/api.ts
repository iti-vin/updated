import { filtersToParamsQuery } from "@shared/utils/Params";
import apiService from "@/services/http";
import { CUT_OFF, LOAN_FILING, LOAN_LEDGER } from "./url";
import { LoanFiling } from "../models/response/loanFiling";
import { LoanLedger } from "../models/response/loanLedger";
import { LookUpResponse } from "@shared/assets/types/Global";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useProfileQuery } from "@shared/api/lookups";

export const LoanLedgerServices = {
  getLoanFiling: async (filters?: Record<string, any>): Promise<LoanFiling> => {
    const params = filtersToParamsQuery(filters);
    const response = await apiService.get<LoanFiling>(LOAN_FILING, { params });
    return response;
  },

  getLoanLedger: async (): Promise<LoanLedger> => {
    const response = await apiService.get<LoanLedger>(LOAN_LEDGER);
    return response;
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
};

export interface ICutOffRequest {
  paymentFrequencyId: number;
  date: string;
}
export interface ICutOffResponse {
  id: number;
  code: string;
  guid: string;
  companyId: number;
  branchId: number;
  name: string;
  description: string;
  dateRange: IDateRange;
  period: LookUpResponse;
  paymentFrequency: LookUpResponse;
}
interface IDateRange {
  dateFrom: string;
  dateTo: string;
}
