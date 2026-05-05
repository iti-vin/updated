import { PayrollDetails } from "@/modules/records/Payslip/models/payrollDetails";
import { sentenceCase, toTitleCase } from "@shared/utils/sharedUtils";
import { RowData } from "../components/ui/PayslipRow";
import { DateTimeUtils, formatNumber, AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { numberToWords } from "@shared/utils";
import { dayType } from "../../Attendance/constant";

export function usePayslipDataMapping(data: PayrollDetails | undefined) {
  if (!data) return { earnings: [], deductions: [], totals: { earning: 0, deduction: 0 } };

  const employee = data.employees[0];
  const employeeName = toTitleCase(employee?.name ?? "name unavailable");
  const cutOff = data.timekeeping.cutOff;
  const payPeriod = AbbreviatedMonthDateRange(cutOff.dateRange.dateFrom, cutOff.dateRange.dateTime);
  const creditDate = DateTimeUtils.getIsoDateWord(cutOff.datePayoutSchedule);
  const netPayAmount = formatNumber(employee.netPay);
  const netPayWord = sentenceCase(numberToWords(Number(employee.netPay.toFixed(2))));

  const totalRegularHours = employee.timekeepingDetails
    .filter((d) => d.dayType.type === dayType.regularDay)
    .reduce((sum, d) => sum + d.dayType.hourType.regular, 0);

  const totalOverTimeHours = employee.timekeepingDetails
    .filter((d) => d.dayType.type === dayType.regularDay)
    .reduce((sum, d) => sum + d.dayType.hourType.overtime, 0);

  const totalNightDifferentialHours = employee.timekeepingDetails
    .filter((d) => d.dayType.type === dayType.regularDay)
    .reduce((sum, d) => sum + d.dayType.hourType.nightDifferential, 0);

  const totalHolidayHours = employee.timekeepingDetails
    .filter((d) => d.dayType.type === dayType.legalHoliday)
    .reduce((sum, d) => sum + d.dayType.hourType.regular, 0);

  const totalEarning = formatNumber(
    employee.basicPay + employee.holiday + employee.overtime + employee.ndndot + employee.otherEarnings
  );

  const totalDeductions = formatNumber(
    employee.payrollDetails.filter((d) => d.isDeducted).reduce((sum, d) => sum + d.amount, 0)
  );

  const formatHours = (h: number) => (h === 0 ? null : h);

  const earnings: RowData[] = [
    { label: "Basic Pay", hours: formatHours(totalRegularHours), amount: employee.basicPay },
    { label: "Legal Holiday", hours: formatHours(totalHolidayHours), amount: employee.holiday },
    { label: "Overtime", hours: formatHours(totalOverTimeHours), amount: employee.overtime },
    { label: "Night Differential Overtime", hours: formatHours(totalNightDifferentialHours), amount: employee.ndndot },
    ...employee.payrollDetails
      .filter((d) => !d.isDeducted && d.amount !== 0)
      .map((d) => ({
        label: toTitleCase(d.payrollItem.name),
        hours: formatHours(d.hours),
        amount: d.amount,
      })),
  ].filter((row) => row.amount && row.amount !== 0);

  const deductions: RowData[] = employee.payrollDetails
    .filter((d) => d.isDeducted && d.amount !== 0)
    .map((d) => ({
      label: toTitleCase(d.payrollItem.name),
      hours: formatHours(d.hours),
      amount: d.amount,
    }));

  return {
    earnings,
    deductions,
    totals: { earning: totalEarning, deduction: totalDeductions },
    employee,
    payPeriod,
    creditDate,
    employeeName,
    netPayAmount,
    netPayWord,
  };
}
