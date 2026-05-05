import { RouteObject } from "react-router-dom";
import Cutoff from "./Cutoff";
import Holiday from "./Holiday";
import PayrollParameter from "./Payroll Parameter";
import ThirteenthMonth from "./13th Month Processing";
import ApprovalSetup from "./ApprovalSetup";
import SchedulerSetup from "./SchedulerSetup";
import UserGroup from "./UserGroup";
import Users from "./Users";

const settingRoutes: RouteObject[] = [
  {
    path: "cutoff",
    element: <Cutoff />,
  },
  {
    path: "holiday",
    element: <Holiday />,
  },
  {
    path: "payroll-parameter",
    element: <PayrollParameter />,
  },
  {
    path: "13th-month-processing",
    element: <ThirteenthMonth />,
  },
  {
    path: "approval-setup",
    element: <ApprovalSetup />,
  },
  {
    path: "scheduler-setup",
    element: <SchedulerSetup />,
  },
  {
    path: "user-group",
    element: <UserGroup />,
  },
  {
    path: "users",
    element: <Users />,
  },
];
export default settingRoutes;
