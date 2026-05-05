import { createContext, FunctionComponent, PropsWithChildren, useContext } from "react";
import { useFiles201Store } from "./store";

interface Props {
  onHandleSubmitFilter(filter?: any): void;
  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
}

const EmployeeProfileContext = createContext<Props>({
  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const EmployeeInfoProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { page, setPage, storedPage, setStoredPage, setStoredFilters } = useFiles201Store();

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
    <EmployeeProfileContext.Provider
      value={{
        onHandleChangePage,
        onHandlePageSize,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </EmployeeProfileContext.Provider>
  );
};

export const useEmployeeProfileContext = (): Props => {
  const context = useContext(EmployeeProfileContext);
  if (!context) {
    throw new Error("useEmployeeProfileContext must be use inside of the EmployeeProfileProvider");
  }

  return context;
};
