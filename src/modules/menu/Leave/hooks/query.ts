import { useQuery } from "@tanstack/react-query";
import { LeaveServices } from "../services";
import { ILeaveBalances } from "../models/response/leaveBalance";
import { LeaveParameterResponse } from "../models/response/leaveParameter";

interface Props {
  id: number;
}

export const useLeaveBalanceQuery = ({ id }: Props) => {
  return useQuery<ILeaveBalances>({
    queryKey: ["leaveBalances_hr", id],
    queryFn: async () => {
      return await LeaveServices.getLeaveBalancesById(id);
    },
    enabled: !!id && id != 0,
  });
};

export const useLeaveParameters = ({}) => {
  return useQuery<LeaveParameterResponse>({
    queryKey: ["leave_parameters"],
    queryFn: async () => {
      return await LeaveServices.getLeaveParameters();
    },
  });
};
