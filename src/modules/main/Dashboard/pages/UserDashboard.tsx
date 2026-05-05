/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import BarCharts from "../components/charts/BarCharts";
import PieCharts from "../components/charts/PieCharts";
import Events from "../components/Events";
import { LeaveCredits } from "../components/LeaveCredits";

export default function UserDashboard() {
  return (
    <>
      <Stack className="2xl:flex-row h-[80%]  ">
        <Stack className="w-full 2xl:w-[65%] flex flex-col">
          <LeaveCredits />
          <Stack className="xl:flex-row flex-1 min-h-0">
            <BarCharts />
            <PieCharts />
          </Stack>
        </Stack>
        <Events />
      </Stack>
    </>
  );
}
