/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Navigate, RouteObject } from "react-router-dom";
import Payslip from ".";
import Monthly from "./pages/Monthly";
import ThirteenthMonth from "./pages/ThirteenthMonth";

const payslipRoutes: RouteObject = {
  path: "record/payslip",
  element: <Payslip />,
  children: [
    { index: true, element: <Navigate to="monthly" /> },
    { path: "monthly", element: <Monthly /> },
    { path: "thirteenth-month", element: <ThirteenthMonth /> },
  ],
};

export default payslipRoutes;
