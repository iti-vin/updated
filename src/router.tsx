/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- React Modules
import { createBrowserRouter, Navigate } from "react-router-dom";
import Root from "@/layout/app/";
import AuthLayout from "@/layout/auth";
import Login from "@/modules/auth/Login";
import cosRoutes from "@/modules/menu/ChangeSchedule/routes";
import ctoRoutes from "@/modules/menu/CompensatoryTimeOff/routes";
import leaveRoutes from "@/modules/menu/Leave/routes";
import mlRoutes from "@/modules/menu/MissedLog/routes";
import obRoutes from "@/modules/menu/OfficialBusiness/routes";
import overtimeRoutes from "@/modules/menu/Overtime/routes";
import offsetRoutes from "@/modules/menu/Offset/routes";
import { Authentication, ProtectedModule } from "@/layout/app/ProtectedRoute";
import userRoutes from "@/modules/user/routes";
import calendarRoutes from "@/modules/main/Calendar/routes";
import Dashboard from "@/modules/main/Dashboard";
import recordRoutes from "./modules/records/routes";
import payslipRoutes from "./modules/records/Payslip/routes";
import timekeepingRoutes from "./modules/timekeeping/routes";
import settingRoutes from "./modules/settings/routes";
import payrollRoutes from "./modules/payroll/routes";
import EmployeeManagementRoutes from "./modules/employee-management/routes";
import payrollDisbursementRoutes from "./modules/payroll/PayrollDisbursement/routes";
import file201Routes from "./modules/employee-management/201Files/routes";

export const router = createBrowserRouter([
  {
    element: <ProtectedModule />,
    children: [
      {
        element: <Root />,
        children: [
          calendarRoutes,
          { path: "dashboard", element: <Dashboard /> },
          payslipRoutes,
          cosRoutes,
          ctoRoutes,
          leaveRoutes,
          mlRoutes,
          obRoutes,
          overtimeRoutes,
          offsetRoutes,
          userRoutes,
          recordRoutes,
          ...settingRoutes,
          timekeepingRoutes,
          payrollRoutes,
          file201Routes,
          EmployeeManagementRoutes,
          payrollDisbursementRoutes,
        ],
      },
    ],
  },
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <Authentication />,
        children: [{ index: true, element: <Login /> }],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/auth/login" replace />,
  },
]);
