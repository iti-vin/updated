/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect } from "react";
import { OfficialBusinessProvider, useOfficialBusinessContext } from "./context";
import PanelNav from "@/layout/main/panel";
import { NavLink, Outlet } from "react-router-dom";
import { Center, Stack } from "@mantine/core";
import { useOfficialBusinessStore } from "./store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { TabName } from "@shared/assets/types/Global";
import CustomBadge from "@shared/components/badge";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import { useFilteredTabs } from "@shared/utils/applicationFilterTab";
import { useLocationListStore } from "@shared/modules/store/LocationStore";

function OfficialBusinessContent() {
  const { activeTab, setActiveTab, cutOffPeriod, officialBusinessTabs, onFetchMaintenanceLocation } =
    useOfficialBusinessContext();

  const { loading, setSelectedRecords, setStoredFilters, setStoredPage, setPage, ...store } =
    useOfficialBusinessStore();

  useEffect(() => {
    onFetchMaintenanceLocation();
    if (activeTab != 0) {
      setStoredFilters({
        DateField: "dateFrom",
        DateFrom: DateTimeUtils.getIsoDateFull(cutOffPeriod[0]?.toString()!),
        DateTo: DateTimeUtils.getIsoDateFull(cutOffPeriod[1]?.toString()!),
      });
    } else {
      setStoredFilters({});
      store.setOBPeriodFilter([null, null]);
    }
    setPage(1);
    store.setBranches([]);
    setSelectedRecords([]);
    store.setFormStatus([]);
    locationStore.setSelectedRecords([]);
    setStoredPage({ Page: 1, PageSize: 15 });
    store.setOBPeriodFilter([cutOffPeriod[0], cutOffPeriod[1]]);
  }, [activeTab, cutOffPeriod, loading]);

  const filteredTabs = useFilteredTabs({
    tabs: officialBusinessTabs,
  });

  const { obReviewalFiled, obApprovalFiled } = useApplicationBadge();

  const reviewFiled = obReviewalFiled > 0 ? obReviewalFiled : 0;
  const approvalFiled = obApprovalFiled > 0 ? obApprovalFiled : 0;

  const locationStore = useLocationListStore();
  return (
    <Stack className="h-full">
      <title>Official Business</title>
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

              locationStore.setSelectedRecords([]);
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

export default function OfficialBusiness() {
  return (
    <OfficialBusinessProvider>
      <OfficialBusinessContent />
    </OfficialBusinessProvider>
  );
}
