/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Center, Stack } from "@mantine/core";
import { NavLink, Outlet } from "react-router-dom";
import PanelNav from "@/layout/main/panel";
import { CTOProvider, useCTOContext } from "./context";
import "./index.css";
import { useGlobalStore } from "@shared/store";
import { useEffect } from "react";
import { useCTOStore } from "./store";
import { TabName } from "@shared/assets/types/Global";
import CustomBadge from "@shared/components/badge";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

function CTOContent() {
  const { ctoTabs, cutOffPeriod, activeTab, setActiveTab } = useCTOContext();
  const { loading, setStoredPage, setSelectedRecords, setStoredFilters, setPage, setDocStatusIds } = useCTOStore();

  const { setTwoDate } = useGlobalStore();

  useEffect(() => {
    setSelectedRecords([]);
    setDocStatusIds([]);

    if (activeTab != 0) {
      setStoredFilters({
        DateField: "dateFrom",
        DateFrom: DateTimeUtils.getIsoDateFull(cutOffPeriod[0]?.toString()!),
        DateTo: DateTimeUtils.getIsoDateFull(cutOffPeriod[1]?.toString()!),
      });
      setTwoDate([cutOffPeriod[0], cutOffPeriod[1]]);
    } else {
      setStoredFilters({});
      setTwoDate([null, null]);
    }
    setStoredPage([]);
    setPage(1);
  }, [activeTab, cutOffPeriod, loading]);

  const filteredTabs = useFilteredTabs({
    tabs: ctoTabs,
  });

  const { ctoReviewalFiled, ctoApprovalFiled } = useApplicationBadge();

  const reviewFiled = ctoReviewalFiled > 0 ? ctoReviewalFiled : 0;
  const approvalFiled = ctoApprovalFiled > 0 ? ctoApprovalFiled : 0;

  return (
    <Stack className="h-full">
      <title>Compensatory Time-Off</title>
      <PanelNav>
        {filteredTabs.map((item) => (
          <NavLink
            to={item.path}
            key={item.index}
            className={({ isActive }) => (isActive ? "active" : "inactive")}
            onClick={() => setActiveTab(item.index)}>
            {({ isActive }) => {
              const isReviewTab = item.path === TabName.REVIEWAL;
              const isApprovalTab = item.path === TabName.APPROVAL;
              const filedCount = isReviewTab ? reviewFiled : isApprovalTab ? approvalFiled : 0;

              return (
                <Center className="flex flex-row w-full h-full items-center">
                  {item.label}
                  {filedCount > 0 && (isReviewTab || isApprovalTab) && (
                    <CustomBadge label={filedCount} isActive={isActive} />
                  )}
                </Center>
              );
            }}
          </NavLink>
        ))}
      </PanelNav>
      <Stack className="h-full bg-white mx-4 mb-3 p-8 rounded-lg select-none overflow-hidden">
        <Outlet />
      </Stack>
    </Stack>
  );
}

export default function CTO() {
  return (
    <CTOProvider>
      <CTOContent />
    </CTOProvider>
  );
}
