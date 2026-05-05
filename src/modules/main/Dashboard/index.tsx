/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack, Text } from "@mantine/core";
import bg from "./assets/background.png";
import "./index.css";
import UserDashboard from "./pages/UserDashboard";
import { useAuthGlobalStore } from "@shared/store/auth";

import Modal from "./components/Modal";
import { DashboardProvider } from "./context";
import { useCurrentCutoff, useProfileQuery } from "@shared/api/lookups";
import { handleDisplayNameDashboard } from "@shared/utils/sharedUtils";
import { useEffect } from "react";
import { LeaveServices } from "@/modules/menu/Leave/services";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { useDashboardStore } from "./store";

export default function Dashboard() {
  const token = useAuthGlobalStore((state) => state.token);
  const { setLeaveOption } = useLeaveStore();
  const { setSelectedCutOff } = useDashboardStore();

  const onFetchLeaveOption = async () => {
    const response = await LeaveServices.getLeaveOptions();
    setLeaveOption(
      response.items.map((item) => ({ id: item.id, name: item.name, type: item.code, amount: item.amount }))
    );
  };

  useEffect(() => {
    onFetchLeaveOption();
  }, []);

  const { data: cutoff } = useCurrentCutoff();

  useEffect(() => {
    if (cutoff) {
      setSelectedCutOff(cutoff.id, cutoff.name, cutoff.dateRange.dateFrom);
    }
  }, [cutoff]);

  if (!token) return <></>;

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleDisplayNameDashboard(employeeName);

  return (
    <DashboardProvider>
      <Stack className="h-full p-4 gap-0">
        <title>Dashboard</title>
        <Stack className="w-full h-full select-none gap-0">
          <Stack
            className="bg-cover bg-center w-full h-[20%] mb-5 p-8 rounded-lg select-none justify-center gap-0"
            style={{ backgroundImage: `url(${bg})` }}>
            <Text fz={{ base: 18, sm: 20, md: 22, lg: 24 }} fw={600} c={"white"}>
              Welcome, {formatName}!
            </Text>
            <Text fz={{ base: 10, sm: 12, md: 13, lg: 14 }} c={"white"}>
              You're looking at HRDotNet, your new tool for work.
            </Text>
          </Stack>
          <UserDashboard />
        </Stack>

        <Modal />
      </Stack>
    </DashboardProvider>
  );
}
