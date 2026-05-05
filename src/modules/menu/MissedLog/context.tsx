/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { createContext, FunctionComponent, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { Tab } from "@shared/assets/types/Global";
import { useMissedLogStore } from "./store/main";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useLocation } from "react-router-dom";

const missedLogTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "reviewal", label: "For Review" },
  { index: 2, path: "approval", label: "For Approval" },
  { index: 3, path: "filings", label: "All Request" },
];

interface MissedLogContextInterface {
  missedLogTabs: Tab[];
  cutOffPeriod: [string | null, string | null];

  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const MissedLogContext = createContext<MissedLogContextInterface>({
  missedLogTabs: [],
  cutOffPeriod: [null, null],
  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const MissedLogProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setPage, setStoredPage, setStoredFilters, storedPage } = useMissedLogStore();

  const { data: cutoff } = useCurrentCutoff();

  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.datePayoutSchedule ?? null,
  ]);

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return missedLogTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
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
    setStoredPage({});
  };

  const onHandleChangePage = (newPage: number) => {
    setPage(newPage);
    setStoredPage({ ...storedPage, Page: newPage });
  };

  const onHandlePageSize = (pageParams: Record<string, any>) => {
    setStoredPage({ ...storedPage, ...pageParams });
  };
  return (
    <MissedLogContext.Provider
      value={{
        missedLogTabs,
        cutOffPeriod,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </MissedLogContext.Provider>
  );
};

export const useMissedLogContext = (): MissedLogContextInterface => {
  const context = useContext(MissedLogContext);
  if (!context) {
    throw new Error("useMissedLogContext must be use inside of the MissedLogProvider");
  }

  return context;
};
