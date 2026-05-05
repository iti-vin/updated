/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Tab } from "@shared/assets/types/Global";
import { createContext, FunctionComponent, PropsWithChildren, useContext } from "react";
import { usePayrollDisbursementStore } from "./store";
import { path } from "./routes";

interface DisbursementContextInterface {
  payrollDisbursementTab: Tab[];

  onHandleSubmitFilter(filter?: Record<string, any>): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const payrollDisbursementTab: Tab[] = [
  { index: 0, path: path.PendingRelease, label: "Pending Release" },
  { index: 1, path: path.OnHold, label: "On Hold" },
  { index: 2, path: path.Released, label: "Released" },
];

const DisbursementContext = createContext<DisbursementContextInterface>({
  payrollDisbursementTab: [],

  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const DisbursementProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setPage, storedPage, setStoredPage, setStoredFilters } = usePayrollDisbursementStore();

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
    <DisbursementContext.Provider
      value={{
        payrollDisbursementTab,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </DisbursementContext.Provider>
  );
};

export const useDisbursementContext = (): DisbursementContextInterface => {
  const context = useContext(DisbursementContext);

  if (!context) {
    throw new Error("useDisbursementContext must be used within and DisbursementProvider");
  }

  return context;
};
