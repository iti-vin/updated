/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Tab } from "@shared/assets/types/Global";
import { createContext, FunctionComponent, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { useOvertimeStore } from "./store";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useLocation } from "react-router-dom";
import { CutoffItems } from "@shared/api/lookups/cutoff";

interface OvertimeContextInterface {
  activeTab: number;
  overtimeTabs: Tab[];
  cutOffPeriod: [string | null, string | null];
  cutoff?: CutoffItems;

  onHandleSubmitFilter(filter?: Record<string, any>): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;

  onRefresh(refresh: () => void): void;
}

const overtimeTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "reviewal", label: "For Review" },
  { index: 2, path: "approval", label: "For Approval" },
  { index: 3, path: "filings", label: "All Request" },
];

const OvertimeContext = createContext<OvertimeContextInterface>({
  activeTab: 0,
  overtimeTabs: overtimeTabs,
  cutOffPeriod: [null, null],
  cutoff: undefined,

  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},

  onRefresh: () => {},
});

export const OvertimeProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setPage, storedPage, setLoading, setStoredPage, setStoredFilters } = useOvertimeStore();

  const { data: cutoff } = useCurrentCutoff();

  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.datePayoutSchedule ?? null,
  ]);

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return overtimeTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
  }, [location.pathname]);

  useEffect(() => {
    if (activeTab != 0) {
      setCutOffPeriod([cutoff?.dateRange.dateFrom!, cutoff?.datePayoutSchedule!]);
    }
  }, [cutoff, activeTab]);

  const onHandleSubmitFilter = (filterParams: Record<string, any>) => {
    setStoredFilters({ ...filterParams });
    if (page > 1) {
      setStoredPage({ Page: 1 });
      setPage(1);
    } else {
      setStoredPage({ Page: page });
      setPage(page);
    }
  };

  const onHandleClearFilter = () => {
    setStoredFilters({});
  };

  const onHandleChangePage = (newPage: number) => {
    setPage(newPage);
    setStoredPage({ ...storedPage, Page: newPage });
  };

  const onHandlePageSize = (pageSize: Record<string, any>) => {
    setPage(1);
    setStoredPage({ Page: 1, ...pageSize });
  };

  const onRefresh = async (refetch: () => void) => {
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
    }
  };

  return (
    <OvertimeContext.Provider
      value={{
        activeTab,
        overtimeTabs,
        cutOffPeriod,
        cutoff,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
        onRefresh,
      }}>
      {children}
    </OvertimeContext.Provider>
  );
};

export const useOvertimeContext = (): OvertimeContextInterface => {
  const context = useContext(OvertimeContext);

  if (!context) {
    throw new Error("useOvertimeContext must be used within and OvertimeProvider");
  }

  return context;
};
