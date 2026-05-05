import { Navigate, RouteObject } from "react-router-dom";
import { OnHoldPage, PendingReleasePage, ReleasedPage } from "./pages";
import { PayrollDisbursement } from ".";

export const path = {
  PendingRelease: "pending-release",
  OnHold: "on-hold",
  Released: "released",
  Disbursement: "payroll/disbursement",
};

const payrollDisbursementRoutes: RouteObject = {
  path: path.Disbursement,
  element: <PayrollDisbursement />,
  children: [
    { index: true, element: <Navigate to={path.PendingRelease} /> },
    { path: path.PendingRelease, element: <PendingReleasePage /> },
    { path: path.OnHold, element: <OnHoldPage /> },
    { path: path.Released, element: <ReleasedPage /> },
  ],
};

export default payrollDisbursementRoutes;
