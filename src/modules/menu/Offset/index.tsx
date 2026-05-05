/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Center, Stack } from "@mantine/core";
import { NavLink, Outlet } from "react-router-dom";
import PanelNav from "@/layout/main/panel";
import { OffsetProvider, useOffsetContext } from "./context";
import "./index.css";
import { useEffect } from "react";
import { useOffsetStore } from "./store";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { TabName } from "@shared/assets/types/Global";
import CustomBadge from "@shared/components/badge";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";

function OffsetContent() {
  const { offsetTabs, cutOffPeriod, activeTab, setActiveTab, } = useOffsetContext();
  const { loading, setStoredFilters, setStoredPage, setSelectedRecords, setPage, setSelectedScheduleRecord } =
    useOffsetStore();

  const { setCutOffPeriod } = useGlobalStore();
  useEffect(() => {
    if (activeTab != 0) {
      setStoredFilters({
        DateField: "dateFiled",
        DateFrom: DateTimeUtils.getIsoDateFull(cutOffPeriod[0]?.toString()!),
        DateTo: DateTimeUtils.getIsoDateFull(cutOffPeriod[1]?.toString()!),
      });
      setCutOffPeriod([cutOffPeriod[0], cutOffPeriod[1]]);
    } else {
      setStoredFilters({});
      setCutOffPeriod([null, null]);
    }
    setSelectedRecords([]);
    setStoredPage([]);
    setPage(1);
    setSelectedScheduleRecord([]);
  }, [activeTab, cutOffPeriod, loading]);

  const filteredTabs = useFilteredTabs({
    tabs: offsetTabs,
  });

  const { offsetReviewalFiled, offsetApprovalFiled } = useApplicationBadge();

  const reviewFiled = offsetReviewalFiled > 0 ? offsetReviewalFiled : 0;
  const approvalFiled = offsetApprovalFiled > 0 ? offsetApprovalFiled : 0;

  return (
    <Stack className="h-full">
      <title>Offset</title>
      <PanelNav>
        {filteredTabs.map((item) => (
          <NavLink
            to={item.path}
            key={item.index}
            className={({ isActive }) => (isActive ? "active" : "inactive")}
            onClick={() => setActiveTab(item.index)}>
            {({ isActive }) => {
              const isReviewTab = item.path.includes(TabName.REVIEWAL);
              const isApprovalTab = item.path.includes(TabName.APPROVAL);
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

export default function Offset() {
  return (
    <OffsetProvider>
      <OffsetContent />
    </OffsetProvider>
  );
}
