import { useTimedQuery } from "@shared/hooks/useTimeQuery";
import { DashboardLeaveBalanceResponse } from "../models/response";
import { DashboardServices } from "../services/api";

export enum DashboardQueryKey {
  LeaveBalance = "dashboard-leave-balance",
}

export const useDashboardBalanceQuery = () => {
  return useTimedQuery<DashboardLeaveBalanceResponse>({
    queryKey: [DashboardQueryKey.LeaveBalance],
    queryFn: async () => DashboardServices.getLeaveBalances(),
  });
};
