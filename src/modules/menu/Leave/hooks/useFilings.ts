import { FilterProps } from "@shared/assets/types/Filter";
import { Panel } from "@shared/assets/types/Global";
import { createModuleQueryKeys } from "@shared/hooks/useQueryKeys";
import { useState } from "react";
import { LeaveServices } from "../services";
import { LeaveItems, LeaveLedgerResponse, LeaveResponse } from "../models/response";
import { useQuery } from "@tanstack/react-query";
import { ModalNames } from "@shared/assets/enums/Modal";
import useLeaveStore from "../store/LeaveStore";

export const lvQueryKeys = createModuleQueryKeys("leave", {
  details: (id: number, type: Panel) => ["leave", "details", id!, type!] as const,
  balances: () => ["leave", "balances"] as const,
  ledger: (id: number, page?: number, pageSize?: number) => ["leave", "ledger", id!, page!, pageSize!] as const,
});

export const useLVMyRequest = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<LeaveResponse>({
    queryKey: lvQueryKeys.request({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await LeaveServices.getAllMyLeave({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...myRequest, executionTime };
};

export const useLVForReview = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forReviewal = useQuery<LeaveResponse>({
    queryKey: lvQueryKeys.reviewal({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await LeaveServices.getAllForReviewalLeave({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...forReviewal, executionTime };
};

export const useLVForApproval = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forApproval = useQuery<LeaveResponse>({
    queryKey: lvQueryKeys.approval({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await LeaveServices.getAllForApprovalLeave({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...forApproval, executionTime };
};

export const useLVAllFilings = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const allFilings = useQuery<LeaveResponse>({
    queryKey: lvQueryKeys.filings({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await LeaveServices.getAllFilingsLeave({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...allFilings, executionTime };
};

export const useLVViewDetailsById = (id: number, type?: Panel) => {
  const { openDialog } = useLeaveStore();
  return useQuery<LeaveItems | null>({
    queryKey: lvQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;
      const apiMap: Record<Panel, (id: number) => Promise<LeaveItems>> = {
        REQUEST: LeaveServices.getMyLeaveById,
        REVIEWAL: LeaveServices.getForReviewalLeaveById,
        APPROVAL: LeaveServices.getForApprovalLeaveById,
        FILINGS: LeaveServices.getFilingsLeaveById,
      };

      const apiFunction = apiMap[type];

      if (!apiFunction) {
        console.warn(`No API function available for type: ${type}`);
        return null;
      }

      return await apiFunction(id);
    },
    enabled: openDialog === ModalNames.View && !!type && !!id,
  });
};

export const useLeaveLedger = (id: number, page?: number, pageSize?: number) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const allFilings = useQuery<LeaveLedgerResponse>({
    queryKey: lvQueryKeys.ledger(id, page!, pageSize!),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await LeaveServices.getMyLeaveLedger({
        LeaveParameterId: id,
        Page: page,
        PageSize: pageSize,
      });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    enabled: id != 0,
  });

  return { ...allFilings, executionTime };
};

export const useLeaveBalances = () => {
  return useQuery({
    queryKey: lvQueryKeys.balances(),
    queryFn: async () => {
      const result = await LeaveServices.getLeaveBalances();

      const mappedBalances = result.leaveBalances.map((item) => {
        return {
          id: item.id,
          value: item.balance,
          name: item.name,
          icon: item.name,
        };
      });

      return mappedBalances;
    },
  });
};
