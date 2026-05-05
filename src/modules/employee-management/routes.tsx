import { RouteObject } from "react-router-dom";
import { Files201 } from "./201Files";
import { OnBoarding } from "./Onboarding";
import { employeeManagementPath } from "./path";
import files201Route from "./201Files/routes";

const EmployeeManagementRoutes: RouteObject = {
  path: employeeManagementPath.Main,
  children: [
    files201Route,
    {
      path: employeeManagementPath.Files201,
      element: <Files201 />,
    },
    {
      path: employeeManagementPath.OnBoarding,
      element: <OnBoarding />,
    },
  ],
};
export default EmployeeManagementRoutes;
