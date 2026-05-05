/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useContext, PropsWithChildren, createContext, FunctionComponent, useState, useEffect, useMemo } from "react";
import { Tab } from "@shared/assets/types/Global";
import { useChangeOfScheduleStore } from "./store";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useLocation } from "react-router-dom";
import { CutoffItems } from "@shared/api/lookups/cutoff";

interface CosContextType {
  cosTabs: Tab[];
  activeTab: number;
  cutoff?: CutoffItems;
  cutOffPeriod: [string | null, string | null];
  setActiveTab(tab: number): void;
  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const cosTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "reviewal", label: "For Review" },
  { index: 2, path: "approval", label: "For Approval" },
  { index: 3, path: "filings", label: "All Request" },
];

const COSContext = createContext<CosContextType>({
  cosTabs: [],
  cutoff: undefined,
  cutOffPeriod: [null, null],
  activeTab: 1,
  setActiveTab: () => {},
  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const CosProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setActiveTab, setPage, storedPage, setStoredPage, setStoredFilters } = useChangeOfScheduleStore();

  const { data: cutoff } = useCurrentCutoff();

  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.datePayoutSchedule ?? null,
  ]);

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return cosTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
  }, [location.pathname]);

  useEffect(() => {
    if (activeTab === 0) {
      setCutOffPeriod(["", ""]);
    } else {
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
    <COSContext.Provider
      value={{
        cosTabs,
        activeTab,
        cutoff,
        cutOffPeriod,
        setActiveTab,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </COSContext.Provider>
  );
};

export const useChangeOfScheduleContext = (): CosContextType => {
  const context = useContext(COSContext);
  if (!context) {
    throw new Error("useChangeOfSchedule must be use inside of the COSProvider");
  }

  return context;
};
