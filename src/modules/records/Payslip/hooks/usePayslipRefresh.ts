import { useQueryClient } from "@tanstack/react-query";
import { usePayslipStore } from "../store";

export const usePayslipRefresh = () => {
  const queryClient = useQueryClient();
  const { activeTab, setRefresh } = usePayslipStore();

  const queryKeyPatterns: Record<string, string> = {
    monthly: "payroll_report",
    thirteenthMonth: "thirteenth_month_report",
  };

  const refreshCurrentPage = async () => {
    setRefresh(true);

    try {
      const baseQueryKey = queryKeyPatterns[activeTab];
      if (baseQueryKey) {
        await queryClient.invalidateQueries({
          queryKey: [baseQueryKey],
          exact: false,
        });

        await queryClient.refetchQueries({
          queryKey: [baseQueryKey],
          exact: false,
        });
      }
    } finally {
      setRefresh(false);
    }
  };

  return { refreshCurrentPage };
};
