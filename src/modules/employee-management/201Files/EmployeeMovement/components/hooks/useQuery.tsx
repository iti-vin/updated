import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { FilterProps } from "@shared/assets/types/Filter";
import { EmployeeMovementServices } from "./services";

export const useEmployeeMovement = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const employeeMovement = useQuery<any>({
    queryKey: ["employee-movement", { ...searchFilters, ...sortFilters }],
    queryFn: async () => {
      const startTime = performance.now();
      const result = await EmployeeMovementServices.getAllEmployeeMovement({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { ...employeeMovement, executionTime };
};
