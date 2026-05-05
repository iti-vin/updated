import { RouteObject } from "react-router-dom";

import EmployeeTimeKeepingRecord from "./EmployeeTimeRecord";
import WorkSchedule from "./WorkSchedule";
import ProcessTimeKeeping from "./ProcessTimeKeeping";
import LeaveAdjustment from "./LeaveAdjustments";

const timekeepingRoutes: RouteObject = {
  path: "timekeeping",
  children: [
    { path: "leave-adjustments", element: <LeaveAdjustment /> },
    {
      path: "employee-list",
      element: <EmployeeTimeKeepingRecord />,
    },
    {
      path: "employee-movement",
      element: <LeaveAdjustment />,
    },
    {
      path: "process-timekeeping",
      element: <ProcessTimeKeeping />,
    },
    {
      path: "work-schedule",
      element: <WorkSchedule />,
    },
  ],
};
export default timekeepingRoutes;
