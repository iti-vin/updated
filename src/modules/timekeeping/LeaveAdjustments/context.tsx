import { createContext, FunctionComponent, PropsWithChildren, useContext } from "react";

interface LeaveAdjustments {}

const LeaveAdjustmentsContext = createContext<LeaveAdjustments>({});

export const LeaveAdjustmentProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  return <LeaveAdjustmentsContext.Provider value={{}}>{children}</LeaveAdjustmentsContext.Provider>;
};

export const useLeaveAdjustmentContext = (): LeaveAdjustments => {
  const context = useContext(LeaveAdjustmentsContext);

  if (!context) throw new Error("useLeaveAdjustmentContext must be used within and LeaveAdjustmentProvider");

  return context;
};
