import { Tab } from "@shared/assets/types/Global";

import { createContext, FunctionComponent, PropsWithChildren, useContext } from "react";
import { useFiles201Store } from "./EmployeeInformation/store";
import { employeeManagementPath } from "../path";

interface Props {
  files201Tabs: Tab[];
  onHandleSubmitFilter: (filter?: Record<string, any>) => void;
  onHandleClearFilter: () => void;
  onHandleChangePage: (page?: number) => void;
  onHandlePageSize: (size?: any) => void;
}

export const files201Tabs: Tab[] = [
  { index: 0, path: employeeManagementPath.EmployeeInformation, label: "Employee Information" },
  { index: 1, path: employeeManagementPath.EmployeeMovement, label: "Employee Movement" },
];

const Files201Context = createContext<any>({
  files201Tabs: [],

  onHandleSubmitFilter: () => {},
  onHandleClearFilter: () => {},
  onHandleChangePage: () => {},
  onHandlePageSize: () => {},
});

export const Files201Provider: FunctionComponent<PropsWithChildren> = ({ children }) => {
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
  };

  const onHandleChangePage = (newPage: number) => {
    setPage(newPage);
    setStoredPage({ ...storedPage, Page: newPage });
  };

  const onHandlePageSize = (pageParams: Record<string, any>) => {
    setStoredPage({ ...storedPage, ...pageParams });
  };

  return (
    <Files201Context.Provider
      value={{ files201Tabs, onHandleChangePage, onHandlePageSize, onHandleSubmitFilter, onHandleClearFilter }}>
      {children}
    </Files201Context.Provider>
  );
};

export const useFiles201Context = (): Props => {
  const context = useContext(Files201Context);

  if (!context) {
    throw new Error("useFiles201Context must be used within and Files201Provider");
  }

  return context;
};
