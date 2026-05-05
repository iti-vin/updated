import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Stack } from "@mantine/core";

import PanelNav from "@/layout/main/panel";
import Loading from "../../../../shared/components/loading";
import { PayslipProvider, usePayslipContext } from "./context";
import { usePayslipStore } from "./store";

function PayslipContent() {
  const { payslipTab } = usePayslipContext();
  const { activeTab, setActiveTab, setStoredFilters, setStoredPage, refresh } = usePayslipStore();

  useEffect(() => {
    const currentTab = payslipTab.find((tab) => location.pathname.includes(tab.path));
    if (currentTab && currentTab.key !== activeTab) {
      setActiveTab(currentTab.key);
    }
  }, [location.pathname, payslipTab, activeTab, setActiveTab]);

  useEffect(() => {
    setStoredFilters([]);
    setStoredPage([]);
  }, [activeTab]);

  return (
    <Stack className="h-full">
      <title>Payslip</title>
      <PanelNav>
        {payslipTab.map((item) => (
          <NavLink key={item.key} to={item.path} className={({ isActive }) => (isActive ? "active" : "inactive")} onClick={() => setActiveTab(item.key)}>
            {item.label}
          </NavLink>
        ))}
      </PanelNav>

      <Stack className="h-full bg-white mx-4 mb-3 p-8 rounded-lg select-none overflow-hidden relative">
        <Outlet />
        {refresh && <Loading />}
      </Stack>
    </Stack>
  );
}

export default function Payslip() {
  return (
    <PayslipProvider>
      <PayslipContent />
    </PayslipProvider>
  );
}
