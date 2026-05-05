import { useQuery } from "@tanstack/react-query";
import { OffsetItems, OffsetResponse } from "../models/response";
import { useState } from "react";
import { OffsetServices } from "../services/api";
import { Panel } from "@shared/assets/types/Global";
import { offQueryKeys } from "../assets/queryKey";
import { useOffsetStore } from "../store";
import { ModalNames } from "@shared/assets/enums/Modal";

interface RequestProps {
  sortFilter: Record<string, any>;
  storedFilters?: Record<string, any>;
}

export const useOFFMyRequest = ({ storedFilters, sortFilter }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<OffsetResponse>({
    queryKey: offQueryKeys.request({ ...storedFilters }, { ...sortFilter }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OffsetServices.getAllMyOFF({ ...storedFilters, ...sortFilter });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, executionTime };
};

export const useOFFForReview = ({ storedFilters, sortFilter }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forReview = useQuery<OffsetResponse>({
    queryKey: offQueryKeys.reviewal({ ...storedFilters }, { ...sortFilter }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OffsetServices.getAllForReviewalOFF({ ...storedFilters, ...sortFilter });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forReview, executionTime };
};

export const useOFFForApproval = ({ storedFilters, sortFilter }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forApproval = useQuery<OffsetResponse>({
    queryKey: offQueryKeys.approval({ ...storedFilters }, { ...sortFilter }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OffsetServices.getAllForApprovalOFF({ ...storedFilters, ...sortFilter });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forApproval, executionTime };
};

export const useOFFAllFiling = ({ storedFilters, sortFilter }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const allFilings = useQuery<OffsetResponse>({
    queryKey: offQueryKeys.filings({ ...storedFilters }, { ...sortFilter }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OffsetServices.getAllFilingsOFF({ ...storedFilters, ...sortFilter });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...allFilings, executionTime };
};

export const useOFFViewDetailsById = (id: number, type?: Panel) => {
  const { openDialog } = useOffsetStore();
  return useQuery<OffsetItems | null>({
    queryKey: offQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;

      const apiMap: Record<Panel, (id: number) => Promise<OffsetItems>> = {
        REQUEST: OffsetServices.getMyOFFById,
        REVIEWAL: OffsetServices.getReviewalOFFById,
        APPROVAL: OffsetServices.getApprovalOFFById,
        FILINGS: OffsetServices.getAllFilingsOFFById,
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
