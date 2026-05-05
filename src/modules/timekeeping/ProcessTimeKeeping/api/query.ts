import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ProcessTkResponse } from "../models/response";
import { ProcessTkServices } from "../services/api";
import { IEmployeeWorkInformation } from "@/modules/records/Payslip/models/employeeWorkInformation";

interface Props {
  sortFilter: Record<string, any>;
  storedFilters?: Record<string, any>;
}

export const enum QueryKeys {
  ProcessTk = "processTk",
  WorkInformation = "work_information",
  Company = "company",
}

export const useProcessTkQuery = ({ storedFilters, sortFilter }: Props) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const myRequest = useQuery<ProcessTkResponse>({
    queryKey: [QueryKeys.ProcessTk, { ...storedFilters }, { ...sortFilter }],
    queryFn: async () => {
      const startTime = performance.now();
      const result = await ProcessTkServices.getAllProcessTk({ ...storedFilters, ...sortFilter });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  return { ...myRequest, executionTime };
};

export const useProcessTkFormQuery = () => {
  const { data: workInformation, ...workInformationQuery } = useQuery<IEmployeeWorkInformation>({
    queryKey: [QueryKeys.WorkInformation],
    queryFn: () => ProcessTkServices.getEmployeeWorkInformation(),
  });

  return { workInformation, workInformationQuery };
};
