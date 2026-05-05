import apiService from "@/services/http";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useQuery } from "@tanstack/react-query";
import { PayrollInformation } from "./profile";

export interface CurrentCutoff {
  items: CutoffItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface CutoffItems {
  id: number;
  guid: string;
  code: string;
  companyId: number;
  name: string;
  description: string;
  dateRange: { dateFrom: string; dateTo: string };
  datePayoutSchedule: string;
  dateModificationDeadline: string;
  period: { id: number; name: string };
  paymentFrequency: { id: number; name: string };
  payrollGroup: { id: number; name: string };
  isActive: boolean;
}

export const fetchCurrentCutoffPeriod = async (payrollInfo?: PayrollInformation): Promise<CutoffItems> => {
  const today = new Date();

  const payload = {
    date: DateTimeUtils.getIsoDateFull(today.toString()),
    paymentFrequencyId: payrollInfo?.paymentFrequency.id,
    payrollGroupId: payrollInfo?.payrollGroup.id,
  };

  return await apiService.post<CutoffItems>("/maintenance/cut-offs/current-cut-off", payload);
};

export const CutOffServices = {
  getCurrentCutOff: async (payload: Record<string, any>) => {
    const response = await apiService.post<CutoffItems>("/maintenance/cut-offs/current-cut-off", payload);
    return response;
  },
};

export const useCurrentCutOffQuery = (payrollInfo?: PayrollInformation) => {
  return useQuery<CutoffItems | null>({
    queryKey: ["current_CutOff", payrollInfo?.payrollGroup.id],
    queryFn: () => fetchCurrentCutoffPeriod(payrollInfo),
    enabled: !!payrollInfo,
  });
};
