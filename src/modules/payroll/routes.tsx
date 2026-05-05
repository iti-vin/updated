import { RouteObject } from "react-router-dom";
import IncomeDeduction from "./IncomeDeduction";
import PayrollProcessing from "./PayrollProcessing";
import { PayrollDisbursement } from "./PayrollDisbursement";

const payrollRoutes: RouteObject = {
  path: "payroll",
  children: [
    { path: "income-deduction", element: <IncomeDeduction /> },
    { path: "processing", element: <PayrollProcessing /> },
    { path: "disbursement", element: <PayrollDisbursement /> },
  ],
};
export default payrollRoutes;
