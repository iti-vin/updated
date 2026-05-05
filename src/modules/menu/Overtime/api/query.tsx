import { useQuery } from "@tanstack/react-query";
import { OvertimeItems, OvertimeResponse } from "../models/response";
import { OvertimeServices } from "../services/api";
import { useState } from "react";
import { Panel } from "@shared/assets/types/Global";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useOvertimeStore } from "../store";
import { createModuleQueryKeys } from "@/hooks/queries";
import { FilterProps } from "@shared/assets/types/Filter";

const otQueryKeys = createModuleQueryKeys("overtime", {
  details: (id: number, type: Panel) => ["overtime", "details", id!, type!] as const,
});

export const useOTMyRequest = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<OvertimeResponse>({
    queryKey: otQueryKeys.request({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OvertimeServices.getAllMyOT({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, executionTime };
};

export const useOTForReview = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forReview = useQuery<OvertimeResponse>({
    queryKey: otQueryKeys.reviewal({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OvertimeServices.getAllForReviewalOT({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forReview, executionTime };
};

export const useOTForApproval = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forApproval = useQuery<OvertimeResponse>({
    queryKey: otQueryKeys.approval({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OvertimeServices.getAllForApprovalOT({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forApproval, executionTime };
};

export const useOTAllFiling = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const allFilings = useQuery<OvertimeResponse>({
    queryKey: otQueryKeys.filings({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OvertimeServices.getAllFilingsOT({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...allFilings, executionTime };
};

export const useOTViewDetailsById = (id: number, type?: Panel) => {
  const { openDialog } = useOvertimeStore();
  return useQuery<OvertimeItems | null>({
    queryKey: otQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;

      const apiMap: Record<Panel, (id: number) => Promise<OvertimeItems>> = {
        REQUEST: OvertimeServices.getMyOTById,
        REVIEWAL: OvertimeServices.getReviewalOTById,
        APPROVAL: OvertimeServices.getApprovalOTById,
        FILINGS: OvertimeServices.getAllFilingsOTById,
      };

      const apiFunction = apiMap[type];

      if (!apiFunction) {
        console.warn(`No API function available for type: ${type}`);
        return null;
      }

      return await apiFunction(id);
    },
    enabled: openDialog === ModalNames.View && !!id && !!type,
    staleTime: 1000 * 60 * 5,
  });
};
