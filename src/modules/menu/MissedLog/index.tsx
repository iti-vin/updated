/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Center, Stack } from "@mantine/core";
import PanelNav from "@/layout/main/panel";
import { useMissedLogStore } from "./store/main";
import { MissedLogProvider, useMissedLogContext } from "./context";
import { useEffect } from "react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { TabName } from "@shared/assets/types/Global";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import CustomBadge from "@shared/components/badge";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";
import { FilterPayloadKey } from "./constant";
import { BranchItemsValues } from "@shared/api/lookups/branch";

function MissedLogContent() {
  const { missedLogTabs, cutOffPeriod } = useMissedLogContext();

  const { setActiveTab, activeTab, loading, setSelectedRecords, setStoredFilters, setStoredPage, setPage, ...store } =
    useMissedLogStore();

  const location = useLocation();

  const currentTab = missedLogTabs.find((tab) => tab.path === location.pathname.split("/").pop())?.index ?? 0;

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  useEffect(() => {
    setSelectedRecords([]);

    if (currentTab !== 0) {
      store.setMLPeriodFilter([cutOffPeriod[0], cutOffPeriod[1]]);
      setStoredFilters({
        DateField: FilterPayloadKey.MissedLogPeriod,
        DateFrom: DateTimeUtils.getIsoDateFull(cutOffPeriod[0]?.toString()!),
        DateTo: DateTimeUtils.getIsoDateFull(cutOffPeriod[1]?.toString()!),
      });
    } else {
      setStoredFilters({});
      store.setMLPeriodFilter([null, null]);
    }

    setStoredPage([]);
    setPage(1);
  }, [currentTab, cutOffPeriod, loading]);

  const filteredTabs = useFilteredTabs({
    tabs: missedLogTabs,
  });

  const { mlReviewalFiled, mlApprovalFiled } = useApplicationBadge();

  const reviewFiled = mlReviewalFiled > 0 ? mlReviewalFiled : 0;
  const approvalFiled = mlApprovalFiled > 0 ? mlApprovalFiled : 0;

  return (
    <Stack className="h-full">
      <title>Missed Log</title>
      <PanelNav>
        {filteredTabs.map((item) => (
          <NavLink
            key={item.index}
            to={item.path}
            className={({ isActive }) => (isActive ? "active" : "inactive")}
            onClick={() => {
              setActiveTab(item.index);
              store.setFormStatus(null);

              store.setBranchCode([BranchItemsValues]);

              store.setSelectedBranchCode([BranchItemsValues]);
            }}>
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

export default function MissedLog() {
  return (
    <MissedLogProvider>
      <MissedLogContent />
    </MissedLogProvider>
  );
}
