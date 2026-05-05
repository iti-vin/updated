import { useQuery } from "@tanstack/react-query";
import { useOfficialBusinessStore } from "../store";
import { OfficialBusinessItems, OfficialBusinessResponse } from "../models/response";
import { Panel } from "@shared/assets/types/Global";
import { OfficialBusinessServices } from "../services/api";
import { obQueryKeys } from "../assets/queryKey";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useState } from "react";
import { FilterProps } from "@shared/assets/types/Filter";

export const useOBMyRequest = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<OfficialBusinessResponse>({
    queryKey: obQueryKeys.request({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OfficialBusinessServices.getAllMyOB({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...myRequest, executionTime };
};

export const useOBForReview = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forReview = useQuery<OfficialBusinessResponse>({
    queryKey: obQueryKeys.reviewal({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OfficialBusinessServices.getAllForReviewalOB({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...forReview, executionTime };
};

export const useOBForApproval = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const forApproval = useQuery<OfficialBusinessResponse>({
    queryKey: obQueryKeys.approval({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OfficialBusinessServices.getAllForApprovalOB({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...forApproval, executionTime };
};

export const useOBAllFilings = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const allFilings = useQuery<OfficialBusinessResponse>({
    queryKey: obQueryKeys.filings({ ...searchFilters }, { ...sortFilters }),
    queryFn: async () => {
      const startTime = performance.now();
      const result = await OfficialBusinessServices.getAllForFilingsOB({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...allFilings, executionTime };
};

export const useOBViewDetailsById = (id: number, type?: Panel) => {
  const { openDialog } = useOfficialBusinessStore();
  const setSingleItem = useOfficialBusinessStore((values) => values.setSingleItem);

  return useQuery<OfficialBusinessItems | null>({
    queryKey: obQueryKeys.details(id, type!),
    queryFn: async () => {
      if (!id || !type) return null;

      const apiMap: Record<Panel, (id: number) => Promise<OfficialBusinessItems>> = {
        REQUEST: OfficialBusinessServices.getAllMyOBById,
        REVIEWAL: OfficialBusinessServices.getAllForReviewalOBLById,
        APPROVAL: OfficialBusinessServices.getAllForApprovalOBById,
        FILINGS: OfficialBusinessServices.getAllForFilingsOBById,
      };

      const apiFunction = apiMap[type];

      if (!apiFunction) return null;

      const result = await apiFunction(id);

      setSingleItem(result);
      return result;
    },
    enabled: openDialog === ModalNames.View && !!type && !!id,
    staleTime: 0,
  });
};
