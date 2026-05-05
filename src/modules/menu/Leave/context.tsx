/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Tab } from "@shared/assets/types/Global";
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import useLeaveStore from "./store/LeaveStore";
import { LeaveServices } from "./services";
import { useCurrentCutoff } from "@shared/api/lookups";
import { useLocation } from "react-router-dom";
import { CutoffItems } from "@shared/api/lookups/cutoff";

interface LeaveContextType {
  activeTab: number;
  leaveTabs: Tab[];
  cutoff?: CutoffItems;
  cutOffPeriod: [string | null, string | null];
  setActiveTab(tab: number): void;

  onFetchLeaveOption(): void;
  onFetchLeaveParameter(): void;

  onHandleSubmitFilter(filter?: Record<string, any>): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const leaveTabs: Tab[] = [
  { index: 0, path: "request", label: "My Request" },
  { index: 1, path: "ledger", label: "My Ledger" },
  { index: 2, path: "reviewal", label: "For Review" },
  { index: 3, path: "approval", label: "For Approval" },
  { index: 4, path: "filings", label: "All Request" },
];

const LeaveContext = createContext<LeaveContextType>({
  activeTab: 0,
  leaveTabs: [],
  cutoff: undefined,
  cutOffPeriod: [null, null],
  setActiveTab: () => {},

  onFetchLeaveOption: () => {},
  onFetchLeaveParameter: () => {},

  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const LeaveProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const {
    page,
    setLeaveOption,
    setLeaveType,

    setActiveTab,
    setLoading,
    setPage,
    setStatus,
    storedPage,
    setStoredPage,
    setStoredFilters,
    setDataFilter,
  } = useLeaveStore();

  const onFetchLeaveOption = async () => {
    const response = await LeaveServices.getLeaveOptions();
    setLeaveOption(
      response.items.map((item) => ({ id: item.id, name: item.name, type: item.code, amount: item.amount }))
    );
  };

  const { data: cutoff } = useCurrentCutoff();

  const [cutOffPeriod, setCutOffPeriod] = useState<[string | null, string | null]>([
    cutoff?.dateRange.dateFrom ?? null,
    cutoff?.datePayoutSchedule ?? null,
  ]);

  const location = useLocation();

  const activeTab = useMemo(() => {
    const currentPath = location.pathname.split("/").pop();

    return leaveTabs.find((tab) => tab.path === currentPath)?.index ?? 0;
  }, [location.pathname]);

  useEffect(() => {
    if (activeTab != 0) {
      setCutOffPeriod([cutoff?.dateRange.dateFrom!, cutoff?.datePayoutSchedule!]);
    }
  }, [cutoff, activeTab]);

  const onFetchLeaveParameter = async () => {
    const response = await LeaveServices.getLeaveParameters({ SortBy: "name" });
    setLeaveType(response.items.map((item) => ({ id: item.id, name: item.name, code: item.code })));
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

  const onHandleClearFilter = async () => {
    setLoading(true);
    setStoredFilters({});
    setDataFilter({
      DocumentNo: null,
      LeaveType: null,
      DateField: null,
      DateFrom: null,
      DateTo: null,
      LeaveParameter: null,
    });
    setStatus([]);
  };

  const onHandleChangePage = (newPage: number) => {
    setLoading(true);
    setPage(newPage);
    setStoredPage({ ...storedPage, Page: newPage });
  };

  const onHandlePageSize = async (pageSize: any) => {
    setPage(1);
    setStoredPage({ Page: 1, ...pageSize });
  };

  return (
    <LeaveContext.Provider
      value={{
        activeTab,
        setActiveTab,
        cutoff,
        leaveTabs,
        cutOffPeriod,
        onFetchLeaveOption,
        onFetchLeaveParameter,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </LeaveContext.Provider>
  );
};

export const useLeaveContext = (): LeaveContextType => {
  const context = useContext(LeaveContext);

  if (!context) {
    throw new Error("useLeave must be use inside of the Leave Provider");
  }

  return context;
};
