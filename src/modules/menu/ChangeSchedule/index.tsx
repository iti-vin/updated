/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Center, Stack } from "@mantine/core";
import PanelNav from "@/layout/main/panel";
import { CosProvider, useChangeOfScheduleContext } from "./context";
import { useChangeOfScheduleStore } from "./store";
import Loading from "../../../../shared/components/loading";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import CustomBadge from "../../../../shared/components/badge";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import { TabName } from "@shared/assets/types/Global";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";
import { useBranchStore } from "@shared/api/lookups/branch";
import { DATE_RANGE_TAB } from "./components/Filter/Drawer";

function COSContent() {
  const { cosTabs, activeTab, setActiveTab, cutOffPeriod } = useChangeOfScheduleContext();
  const { setStoredFilters, setStoredPage, setSelectedRecords, refresh, loading, setPage, ...store } =
    useChangeOfScheduleStore();

  const { setSelectedBranches, setSelectedBranch } = useBranchStore();

  useEffect(() => {
    setSelectedRecords([]);
    store.setDocStatusIds([]);

    if (activeTab != 0) {
      setStoredFilters({
        DateField: "dateFrom",
        DateFrom: DateTimeUtils.getIsoDateFull(cutOffPeriod[0]?.toString()!),
        DateTo: DateTimeUtils.getIsoDateFull(cutOffPeriod[1]?.toString()!),
      });
    } else {
      setStoredFilters({});
      store.setCOSPeriodFilter([null, null]);
    }
    setPage(1);
    setSelectedRecords([]);
    store.setFormStatus([]);
    setStoredPage({ Page: 1, PageSize: 15 });
    store.setCOSPeriodFilter([cutOffPeriod[0], cutOffPeriod[1]]);
  }, [activeTab, cutOffPeriod, loading]);

  const filteredTabs = useFilteredTabs({
    tabs: cosTabs,
  });

  const { cosReviewalFiled, cosApprovalFiled } = useApplicationBadge();

  const reviewFiled = cosReviewalFiled > 0 ? cosReviewalFiled : 0;
  const approvalFiled = cosApprovalFiled > 0 ? cosApprovalFiled : 0;

  return (
    <Stack className="h-full">
      <title>Change of Schedule</title>
      <PanelNav>
        {filteredTabs.map((item) => (
          <NavLink
            key={item.index}
            to={item.path}
            className={({ isActive }) => (isActive ? "active" : "inactive")}
            onClick={() => {
              setActiveTab(item.index);
              store.setFormStatus(null);
              store.setBranchCode([]);
              store.setSelectedBranchCode([]);
              store.setSelectedScheduleRecord([]);

              setSelectedBranches([]);
              setSelectedBranch([]);
              store.setDocStatusIds([]);
              store.setFilterActiveTab(DATE_RANGE_TAB.COS);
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

      <Stack className="h-full bg-white mx-4 mb-3 p-8 rounded-lg select-none overflow-hidden relative">
        <Outlet />
        {refresh && <Loading />}
      </Stack>
    </Stack>
  );
}

export default function COS() {
  return (
    <CosProvider>
      <COSContent />
    </CosProvider>
  );
}
