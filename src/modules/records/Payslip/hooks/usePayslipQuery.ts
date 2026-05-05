import { useQuery } from "@tanstack/react-query";
import { PayrollServices } from "../servicess/api";
import { ICompanyResponse } from "../models/company";
import { PayrollReport } from "../models/payrollReport";
import { PayrollDetails } from "../models/payrollDetails";
import { IEmployeeWorkInformation } from "../models/employeeWorkInformation";
import { ThirteenthMonth } from "../models/thirteenthMonthDetails";

export function usePayslipData(id: number) {
  const { data: payrollReport, ...payrollReportQuery } = useQuery<PayrollReport>({
    queryKey: ["payroll_report"],
    queryFn: () => PayrollServices.getPayrollReport(),
  });

  const { data: payrollDetails, ...payrollDetailsQuery } = useQuery<PayrollDetails>({
    queryKey: ["payroll_details", id],
    queryFn: () => PayrollServices.getPayrollDetails(id),
    enabled: !!id,
  });

  const { data: workInformation, ...workInformationQuery } = useQuery<IEmployeeWorkInformation>({
    queryKey: ["work_information"],
    queryFn: () => PayrollServices.getEmployeeWorkInformation(),
  });

  const { data: thirteenthMonth, ...thirteenthMonthQuery } = useQuery<ThirteenthMonth>({
    queryKey: ["thirteenth_month_details"],
    queryFn: () => PayrollServices.getJsonThirteenthMonthDetails(),
  });

  const { data: companyData, ...companyInformationQuery } = useQuery<ICompanyResponse>({
    queryKey: ["company", workInformation?.code],
    queryFn: () => PayrollServices.getCompany(workInformation!),
    enabled: !!workInformation,
  });

  return {
    payrollReport,
    payrollDetails,
    workInformation,
    thirteenthMonth,
    companyData,
    payrollReportQuery,
    payrollDetailsQuery,
    workInformationQuery,
    thirteenthMonthQuery,
    companyInformationQuery,
  };
}
