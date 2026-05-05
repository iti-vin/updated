/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect } from "react";
import { Center, Stack } from "@mantine/core";
import { NavLink, Outlet } from "react-router-dom";
import PanelNav from "@/layout/main/panel";
import { OvertimeProvider, useOvertimeContext } from "./context";
import { useOvertimeStore } from "./store";
import "./index.css";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { TabName } from "@shared/assets/types/Global";
import CustomBadge from "@shared/components/badge";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";
import { useBranchStore } from "@shared/api/lookups/branch";

const OvertimeContent = () => {
  const { activeTab, overtimeTabs, cutOffPeriod } = useOvertimeContext();
  const {
    loading,
    setActiveTab,
    setStoredFilters,
    setStoredPage,
    setSelectedRecords,
    setPage,
    setSelectedScheduleRecord,
    setDocStatusIds,
  } = useOvertimeStore();

  const { setCutOffPeriod } = useGlobalStore();
  const { setSelectedBranch, setSelectedBranches } = useBranchStore();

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
    setPage(1);
    setStoredPage([]);
    setDocStatusIds([]);
    setSelectedRecords([]);
    setSelectedScheduleRecord([]);

    setSelectedBranches([]);
    setSelectedBranch([]);
  }, [activeTab, cutOffPeriod, loading]);

  const filteredTabs = useFilteredTabs({
    tabs: overtimeTabs,
  });

  const { overtimeReviewalFiled, overtimeApprovalFiled } = useApplicationBadge();

  const reviewFiled = overtimeReviewalFiled > 0 ? overtimeReviewalFiled : 0;
  const approvalFiled = overtimeApprovalFiled > 0 ? overtimeApprovalFiled : 0;

  return (
    <Stack className="h-full">
      <title>Overtime</title>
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
};

export default function Overtime() {
  return (
    <OvertimeProvider>
      <OvertimeContent />
    </OvertimeProvider>
  );
}
