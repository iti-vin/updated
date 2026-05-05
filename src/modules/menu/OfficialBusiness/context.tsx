/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Tab } from "@shared/assets/types/Global";
import { createContext, FunctionComponent, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { useOfficialBusinessStore } from "./store";
import { OfficialBusinessServices } from "./services/api";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useCurrentMonthRange } from "@shared/hooks/useMonthRange";
import { useLocation } from "react-router-dom";

interface OfficialBusinessContextInterface {
  officialBusinessTabs: Tab[];
  cutOffPeriod: [string | null, string | null];

  activeTab: number;
  setActiveTab(tab: number): void;

  onFetchMaintenanceBranch(id?: string): void;
  onFetchMaintenanceLocation(): void;

  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const officialBusinessTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "reviewal", label: "For Review" },
  { index: 2, path: "approval", label: "For Approval" },
  { index: 3, path: "filings", label: "All Request" },
];

const OfficialBusinessContext = createContext<OfficialBusinessContextInterface>({
  officialBusinessTabs: [],
  cutOffPeriod: [null, null],
  activeTab: 1,
  setActiveTab: () => {},
  onFetchMaintenanceBranch: () => {},
  onFetchMaintenanceLocation: () => {},
  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const OfficialBusinessProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setActiveTab, setBranches, setLocations, setPage, storedPage, setStoredPage, setStoredFilters } =
    useOfficialBusinessStore();

  const { data: cutoff } = useCurrentCutoff();

  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.datePayoutSchedule ?? null,
  ]);

  const { first, last } = useCurrentMonthRange();

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return officialBusinessTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
  }, [location.pathname]);

  useEffect(() => {
    if (activeTab === 0) {
      setCutOffPeriod([first, last]);
    } else {
      setCutOffPeriod([cutoff?.dateRange.dateFrom!, cutoff?.datePayoutSchedule!]);
    }
  }, [cutoff, activeTab]);

  const onFetchMaintenanceBranch = async (id: string) => {
    const response = await OfficialBusinessServices.getAllBranch(id);
    setBranches(response.items.map((item) => ({ id: item.id.toString(), name: item.name, code: item.code })));
  };

  const onFetchMaintenanceLocation = async () => {
    const response = await OfficialBusinessServices.getAllLocation();
    setLocations((response.items ?? []).map((item) => ({ id: item.id, name: item.name, code: item.code })));
  };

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
    <OfficialBusinessContext.Provider
      value={{
        cutOffPeriod,
        activeTab,
        setActiveTab,
        officialBusinessTabs,
        onFetchMaintenanceBranch,
        onFetchMaintenanceLocation,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </OfficialBusinessContext.Provider>
  );
};

export const useOfficialBusinessContext = () => {
  const context = useContext(OfficialBusinessContext);
  if (!context) {
    throw new Error("useOfficialBusinessContext must be used within an OfficialBusinessProvider");
  }
  return context;
};
