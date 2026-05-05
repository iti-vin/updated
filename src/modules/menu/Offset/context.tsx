/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- React Modules
import { createContext, FunctionComponent, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";

//--- Shared Modules
import { Tab } from "@shared/assets/types/Global";
import { useOffsetStore } from "./store";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useLocation } from "react-router-dom";
import { CutoffItems } from "@shared/api/lookups/cutoff";

interface OffsetContextInterface {
  activeTab: number;
  offsetTabs: Tab[];
  cutoff?: CutoffItems;
  cutOffPeriod: [string | null, string | null];
  setActiveTab(tab: number): void;

  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;

  onRefresh(refresh: () => void): void;
}

const offsetTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "reviewal", label: "For Review" },
  { index: 2, path: "approval", label: "For Approval" },
  { index: 3, path: "filings", label: "All Request" },
];

const OffsetContext = createContext<OffsetContextInterface>({
  activeTab: 0,
  offsetTabs: offsetTabs,
  cutoff: undefined,
  cutOffPeriod: [null, null],
  setActiveTab: () => {},

  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},

  onRefresh: () => {},
});

export const OffsetProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, storedPage, setLoading, setPage, setStoredPage, setStoredFilters, setActiveTab } = useOffsetStore();
  const { data: cutoff } = useCurrentCutoff();
  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.dateRange.dateTo ?? null,
  ]);

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return offsetTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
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

  const onRefresh = async (refetch: () => void) => {
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
    }
  };

  return (
    <OffsetContext.Provider
      value={{
        activeTab,
        setActiveTab,
        cutoff,
        offsetTabs,
        cutOffPeriod,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
        onRefresh,
      }}>
      {children}
    </OffsetContext.Provider>
  );
};

export const useOffsetContext = (): OffsetContextInterface => {
  const context = useContext(OffsetContext);

  if (!context) {
    throw new Error("useOffsetContext must be used within a OffsetProvider");
  }

  return context;
};
