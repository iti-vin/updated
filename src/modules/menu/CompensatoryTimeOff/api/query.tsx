import { createModuleQueryKeys } from "@/hooks/queries";
import { Panel } from "@shared/assets/types/Global";
import { useQuery } from "@tanstack/react-query";
import { CTOServices } from "../services/api";
import { CTOItems, CTOResponse } from "../models/response";
import { useState } from "react";
import { useCTOStore } from "../store";
import { ModalNames } from "@shared/assets/enums/Modal";

interface RequestProps {
  sortFilters: Record<string, any>;
  searchFilters?: Record<string, any>;
}

const ctoQueryKeys = createModuleQueryKeys("cto", {
  details: (id: number, type: Panel) => ["cto", "details", id!, type!] as const,
});

export const useCTOMyRequest = ({ searchFilters, sortFilters }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<CTOResponse>({
    queryKey: ctoQueryKeys.request({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getAllMyCTO({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...myRequest, time: executionTime };
};

export const useCTOForReviewal = ({ searchFilters, sortFilters }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forReview = useQuery<CTOResponse>({
    queryKey: ctoQueryKeys.reviewal({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getAllForReviewalCTO({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forReview, time: executionTime };
};

export const useCTOForApproval = ({ searchFilters, sortFilters }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forApproval = useQuery<CTOResponse>({
    queryKey: ctoQueryKeys.approval({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getAllForApprovalCTO({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forApproval, time: executionTime };
};

export const useCTOAllFilings = ({ searchFilters, sortFilters }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forFilings = useQuery<CTOResponse>({
    queryKey: ctoQueryKeys.filings({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getAllFilingsCTO({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...forFilings, time: executionTime };
};

export const useCTOViewDetailsById = (id: number, type?: Panel) => {
  const { openDialog } = useCTOStore();
  return useQuery<CTOItems | null>({
    queryKey: ctoQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;

      const apiMap: Record<Panel, (id: number) => Promise<CTOItems>> = {
        REQUEST: CTOServices.getMyCTOById,
        REVIEWAL: CTOServices.getReviewalCTOById,
        APPROVAL: CTOServices.getApprovalCTOById,
        FILINGS: CTOServices.getAllFilingsCTOById,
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
