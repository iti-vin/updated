import { createContext, useContext, ReactNode } from "react";
import { useIncomeDeductionStore } from "../store";

interface IncomeDeductionContextProps {
  onHandleSubmitFilter: (filter?: any) => void;
  onHandleClearFilter: () => void;
}

const IncomeDeductionContext = createContext<IncomeDeductionContextProps | undefined>(undefined);

interface IncomeDeductionProviderProps {
  children: ReactNode;
}

export function IncomeDeductionProvider({ children }: IncomeDeductionProviderProps) {
  const { page, setLoading, setPage, setStoredPage, setStoredFilters } = useIncomeDeductionStore();

  const onHandleSubmitFilter = (filterParams: Record<string, any>) => {
    setLoading(true);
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
    setLoading(true);
  };

  return (
    <IncomeDeductionContext.Provider
      value={{
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </IncomeDeductionContext.Provider>
  );
}

export function useIncomeDeductionContext() {
  const context = useContext(IncomeDeductionContext);
  if (!context) {
    throw new Error("useIncomeDeductionContext must be used within IncomeDeductionProvider");
  }
  return context;
}
