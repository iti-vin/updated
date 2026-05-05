import { useState } from "react";
import { PayrollDisbursementItems, PayrollDisbursementResponse } from "../models/response/PayrollDisbursement";
import { useQuery } from "@tanstack/react-query";
import { PayrollProcessingServices } from "../services/api";

interface RequestProps {
  sortFilter: Record<string, PayrollDisbursementItems>;
  storedFilters?: Record<string, PayrollDisbursementItems>;
}

export const usePayrollProcessingAllFilingQuery = ({ storedFilters, sortFilter }: RequestProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const allFilings = useQuery<PayrollDisbursementResponse>({
    queryKey: ["filings_payroll_processing", { ...storedFilters }, { ...sortFilter }],
    queryFn: async () => {
      const startTime = performance.now();
      const result = await PayrollProcessingServices.getAllPayrolls({ ...storedFilters, ...sortFilter });
      const endTime = performance.now();
      const executionTime = (endTime - startTime) / 1000;
      setExecutionTime(executionTime.toFixed(3).toString());
      return result;
    },
  });

  return { ...allFilings, executionTime };
};

export const usePayrollProcessingByIdQuery = (id: number) => {
  return useQuery<PayrollDisbursementItems | null>({
    queryKey: ["payroll_processing_details", id],
    queryFn: async () => {
      if (!id) return null;

      return await PayrollProcessingServices.getAllPayrollById(id);
    },
    enabled: !!id,
  });
};
