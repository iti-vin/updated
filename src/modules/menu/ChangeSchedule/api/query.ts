import { FilterProps } from "@shared/assets/types/Filter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ChangeSchedule, CosItems } from "../models/response";
import { cosQueryKeys } from "../assets/query";
import { CosServices } from "../services/api";
import { useChangeOfScheduleStore } from "../store";
import { Panel } from "@shared/assets/types/Global";
import { useAuthGlobalStore } from "@shared/store/auth";
import { ModalNames } from "@shared/assets/enums/Modal";

export const useCosRequestQuery = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<ChangeSchedule>({
    queryKey: cosQueryKeys.request({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CosServices.getAllMyCOS({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...myRequest, executionTime };
};

export const useCosAllFilingQuery = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");
  const myRequest = useQuery<ChangeSchedule>({
    queryKey: cosQueryKeys.filings({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CosServices.getCosAllFiling({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...myRequest, executionTime };
};

export const useCosForReviewQuery = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");
  const { jwt } = useAuthGlobalStore();
  const myRequest = useQuery<ChangeSchedule>({
    queryKey: cosQueryKeys.reviewal({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CosServices.getAllCosReviewal({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    enabled: jwt?.CanReview === true,
  });

  return { ...myRequest, executionTime };
};

export const useCosForApprovalQuery = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");
  const { jwt } = useAuthGlobalStore();
  const myRequest = useQuery<ChangeSchedule>({
    queryKey: cosQueryKeys.approval({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CosServices.getAllCosApproval({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    enabled: jwt?.CanApprove === true,
  });

  return { ...myRequest, executionTime };
};

export const useCosViewDetailsByIdQuery = (id: number, type?: Panel) => {
  const { openDialog } = useChangeOfScheduleStore();
  return useQuery<CosItems | null>({
    queryKey: cosQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;

      const apiMap: Record<Panel, (id: number) => Promise<CosItems>> = {
        REQUEST: CosServices.getMyCOSById,
        REVIEWAL: CosServices.getReviewalCOSById,
        APPROVAL: CosServices.getApprovalCOSById,
        FILINGS: CosServices.getCosAllForFilingById,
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

export const useMyRequestDateFiled = () => {
  return useQuery<ChangeSchedule | null>({
    queryKey: ["my-request-date-filed"],
    queryFn: () => CosServices.getMyRequestDateField(),
  });
};

export const useAllRequestDateFiledEmployee = () => {
  return useQuery<ChangeSchedule | null>({
    queryKey: ["all-request-date-filed"],
    queryFn: () => CosServices.getAllRequestDateFiledEmployee(),
  });
};
