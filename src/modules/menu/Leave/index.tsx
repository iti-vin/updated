/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Center, Stack } from "@mantine/core";
import PanelNav from "@/layout/main/panel";
import { LeaveProvider, useLeaveContext } from "./context";
import useLeaveStore from "./store/LeaveStore";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { TabName } from "@shared/assets/types/Global";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import CustomBadge from "@shared/components/badge";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";

function LeaveContent() {
  const { activeTab, cutOffPeriod, setActiveTab, leaveTabs, onFetchLeaveParameter, onFetchLeaveOption } =
    useLeaveContext();
  const { loading, setStoredFilters, setStoredPage, setSelectedRecords, setPage, setSelectedDocStatus } =
    useLeaveStore();

  useEffect(() => {
    onFetchLeaveParameter();
    onFetchLeaveOption();
  }, []);

  const { setTwoDate } = useGlobalStore();
  useEffect(() => {
    setSelectedRecords([]);
    setSelectedDocStatus([]);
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
    tabs: leaveTabs,
  });

  const { leaveReviewalFiled, leaveApprovalFiled } = useApplicationBadge();

  const reviewFiled = leaveReviewalFiled > 0 ? leaveReviewalFiled : 0;
  const approvalFiled = leaveApprovalFiled > 0 ? leaveApprovalFiled : 0;

  return (
    <Stack className="h-full">
      <title>Leave</title>
      <PanelNav>
        {filteredTabs.map((item) => (
          <NavLink
            key={item.index}
            to={item.path}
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

export default function Leave() {
  return (
    <LeaveProvider>
      <LeaveContent />
    </LeaveProvider>
  );
}
