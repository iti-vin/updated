/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useCurrentCutoff } from "@shared/api/lookups";
import { CutoffItems } from "@shared/api/lookups/cutoff";
import { createContext, PropsWithChildren, useContext } from "react";

interface DashboardContextI {
  cutoff?: CutoffItems;
}

const DashboardContext = createContext<DashboardContextI>({
  cutoff: undefined,
} as DashboardContextI);

export const DashboardProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const { data: cutoff } = useCurrentCutoff();

  return (
    <DashboardContext.Provider
      value={{
        cutoff,
      }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = (): DashboardContextI => {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error("useDashboardContext must be used within a DashboardProvider");
  }

  return context;
};
