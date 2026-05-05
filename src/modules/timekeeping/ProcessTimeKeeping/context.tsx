/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { createContext, FunctionComponent, PropsWithChildren, useContext } from "react";
import { useProcessTkStore } from "./store";

interface ProcessTkContextProps {
  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const ProcessTkContext = createContext<ProcessTkContextProps>({
  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const ProcessTkProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setPage, storedPage, setStoredPage, setStoredFilters } = useProcessTkStore();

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
    <ProcessTkContext.Provider
      value={{ onHandleChangePage, onHandlePageSize, onHandleSubmitFilter, onHandleClearFilter }}>
      {children}
    </ProcessTkContext.Provider>
  );
};

export const useProcessTkContext = (): ProcessTkContextProps => {
  const context = useContext(ProcessTkContext);

  if (!context) {
    throw new Error("useOffsetContext must be used within a OffsetProvider");
  }

  return context;
};
