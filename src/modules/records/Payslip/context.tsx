import { createContext, PropsWithChildren, useContext } from "react";
import { usePayslipStore } from "./store";

export interface Tab {
  key: string;
  path: string;
  label: string;
}

interface IPayslipContext {
  payslipTab: Tab[];
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
}
const payslipTab: Tab[] = [
  { key: "monthly", path: "monthly", label: "Monthly" },
  { key: "thirteenthMonth", path: "thirteenth-month", label: "13th Month" },
];

export const PayslipContext = createContext<IPayslipContext>({
  payslipTab: [],
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
});

export const PayslipProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const { setPage, storedPage, setLoading, setStoredPage, setStoredFilters } = usePayslipStore();

  const onHandleSubmitFilter = (filterParams: Record<string, any>) => {
    setStoredFilters({ ...filterParams });
  };

  const onHandleClearFilter = () => {
    setStoredFilters({});
    setLoading(true);
  };

  const onHandleChangePage = (newPage: number) => {
    setLoading(true);
    setPage(newPage);
    setStoredPage({ ...storedPage, Page: newPage });
  };

  const onHandlePageSize = (pageParams: Record<string, any>) => {
    setLoading(true);
    setStoredPage({ ...storedPage, ...pageParams });
  };

  return (
    <PayslipContext.Provider
      value={{
        payslipTab,
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </PayslipContext.Provider>
  );
};

export const usePayslipContext = (): IPayslipContext => {
  const context = useContext(PayslipContext);
  if (!context) {
    throw new Error("usePayslip must be use inside of the PayslipProvider");
  }
  return context;
};
