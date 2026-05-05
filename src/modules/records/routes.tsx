import { RouteObject } from "react-router-dom";
import Payslip from "./Payslip";
import LoanLedger from "./LoanLedger";
import Attendance from "./Attendance";

const recordRoutes: RouteObject = {
  path: "record",
  children: [
    {
      path: "attendance",
      element: <Attendance />,
    },
    {
      path: "payslip",
      element: <Payslip />,
    },
    {
      path: "loan-ledger",
      element: <LoanLedger />,
    },
  ],
};
export default recordRoutes;
