/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect } from "react";
import { Stack } from "@mantine/core";
import { NavLink, Outlet } from "react-router-dom";
import PanelNav from "@/layout/main/panel";
import { usePayrollDisbursementStore } from "./store";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useCurrentCutoff } from "@shared/api/lookups";
import { DisbursementProvider, useDisbursementContext } from "./context";

const PayrollDisbursementContent = () => {
  const { payrollDisbursementTab } = useDisbursementContext();
  const { loading, activeTab, setActiveTab, setStoredFilters, setStoredPage, setSelectedRecords, setPage } =
    usePayrollDisbursementStore();

  const { setTwoDate } = useGlobalStore();
  const { data } = useCurrentCutoff();
  useEffect(() => {
    setSelectedRecords([]);
    setTwoDate([data?.dateRange.dateFrom!, data?.dateRange.dateTo!]);
    setStoredFilters({
      DateField: "dateFiled",
      DateFrom: DateTimeUtils.getIsoDateFull(data?.dateRange.dateFrom!),
      DateTo: DateTimeUtils.getIsoDateFull(data?.dateRange.dateTo!),
    });
    setStoredPage([]);
    setPage(1);
  }, [activeTab, data, loading]);

  return (
    <Stack className="h-full">
      <title>Payroll Disbursement</title>
      <PanelNav>
        {payrollDisbursementTab.map((item) => (
          <NavLink
            to={item.path}
            key={item.index}
            className={({ isActive }) => (isActive ? "active" : "inactive")}
            onClick={() => setActiveTab(item.index)}>
            {({}) => <>{item.label}</>}
          </NavLink>
        ))}
      </PanelNav>
      <Stack className="h-full bg-white mx-4 mb-3 p-8 rounded-lg select-none overflow-hidden">
        <Outlet />
      </Stack>
    </Stack>
  );
};

export function PayrollDisbursement() {
  return (
    <DisbursementProvider>
      <PayrollDisbursementContent />
    </DisbursementProvider>
  );
}
