import { createContext, FunctionComponent, PropsWithChildren, useContext } from "react";

interface PayrollProcessing {}

const PayrollProcessingContext = createContext<PayrollProcessing>({});

export const PayrollProcessingProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  return <PayrollProcessingContext.Provider value={{}}>{children}</PayrollProcessingContext.Provider>;
};

export const usePayrollProcessingContext = (): PayrollProcessing => {
  const context = useContext(PayrollProcessingContext);

  if (!context) throw new Error("usePayrollProcessingContext must be used within and PayrollProcessingProvider");

  return context;
};
