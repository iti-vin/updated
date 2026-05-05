import { Navigate, RouteObject } from "react-router-dom";
import { Files201 } from ".";
import { employeeManagementPath } from "../path";
import EmployeeMovement from "@/modules/employee-management/201Files/EmployeeMovement";
import EmployeeInfo from "./EmployeeInformation";

const basePath = `${employeeManagementPath.Main}/${employeeManagementPath.Files201}`;

const file201Routes: RouteObject = {
  path: basePath,
  element: <Files201 />,
  children: [
    { index: true, element: <Navigate to={employeeManagementPath.EmployeeInformation} /> },
    { path: employeeManagementPath.EmployeeInformation, element: <EmployeeInfo /> },
    {
      path: employeeManagementPath.EmployeeMovement,
      element: <EmployeeMovement />,
    },
  ],
};

export default file201Routes;
