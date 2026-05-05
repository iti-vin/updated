import { Panel } from "@shared/assets/types/Global";
import { MissedLogItems, MissedLogResponse } from "../models/response";
import { MissedLogServices } from "../services";
import { useQuery } from "@tanstack/react-query";
import { FilterProps } from "@shared/assets/types/Filter";
import { useState } from "react";
import { mlQueryKeys } from "../assets/queryKey";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useMissedLogStore } from "../store/main";

export const useMLMyRequest = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<MissedLogResponse>({
    queryKey: mlQueryKeys.request({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await MissedLogServices.getAllMyMissedLog({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, executionTime };
};

export const useMLForReview = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<MissedLogResponse>({
    queryKey: mlQueryKeys.reviewal({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await MissedLogServices.getAllForReviewalML({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, executionTime };
};

export const useMLForApproval = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<MissedLogResponse>({
    queryKey: mlQueryKeys.approval({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await MissedLogServices.getAllForApprovalML({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, executionTime };
};

export const useMLAllFiling = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<MissedLogResponse>({
    queryKey: mlQueryKeys.filings({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await MissedLogServices.getAllForFilingsML({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, executionTime };
};

export const useMLViewDetailsById = (id: number, type?: Panel) => {
  const { openDialog } = useMissedLogStore();
  return useQuery<MissedLogItems | null>({
    queryKey: mlQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;

      const apiMap: Record<Panel, (id: number) => Promise<MissedLogItems>> = {
        REQUEST: MissedLogServices.getAllMyMissedLogById,
        REVIEWAL: MissedLogServices.getAllForReviewalMLById,
        APPROVAL: MissedLogServices.getAllForApprovalMLById,
        FILINGS: MissedLogServices.getAllForFilingsMLById,
      };

      const apiFunction = apiMap[type];

      if (!apiFunction) {
        console.warn(`No API function available for type: ${type}`);
        return null;
      }

      return await apiFunction(id);
    },
    enabled: openDialog === ModalNames.View && !!type && !!id,
    staleTime: 1000 * 60 * 5,
  });
};
