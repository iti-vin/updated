/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- React Modules
import { createContext, FunctionComponent, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";

//--- Shared Modules
import { Tab } from "@shared/assets/types/Global";
import { useCTOStore } from "./store";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useLocation } from "react-router-dom";
import { CutoffItems } from "@shared/api/lookups/cutoff";

interface CTOContextInterface {
  ctoTabs: Tab[];
  cutoff?: CutoffItems;
  cutOffPeriod: [string | null, string | null];

  activeTab: number;
  setActiveTab(activeTab: number): void;

  onHandleSubmitFilter(filter?: Record<string, any>): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: Record<string, any>): void;
}

const ctoTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "reviewal", label: "For Review" },
  { index: 2, path: "approval", label: "For Approval" },
  { index: 3, path: "filings", label: "All Request" },
];

const CTOContext = createContext<CTOContextInterface>({
  ctoTabs: ctoTabs,
  cutOffPeriod: [null, null],
  cutoff: undefined,
  activeTab: 0,
  setActiveTab: () => {},

  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const CTOProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { setPage, setActiveTab, storedPage, setStoredPage, setStoredFilters, page } = useCTOStore();

  const { data: cutoff } = useCurrentCutoff();

  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.datePayoutSchedule ?? null,
  ]);

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return ctoTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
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

  const onHandlePageSize = (pageParams: Record<string, any>) => {
    setStoredPage({ ...storedPage, ...pageParams });
  };
  return (
    <CTOContext.Provider
      value={{
        activeTab,
        setActiveTab,
        ctoTabs,
        cutoff,
        cutOffPeriod,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </CTOContext.Provider>
  );
};

export const useCTOContext = (): CTOContextInterface => {
  const context = useContext(CTOContext);

  if (!context) {
    throw new Error("useCTOContext must be used within a CTOProvider");
  }

  return context;
};
