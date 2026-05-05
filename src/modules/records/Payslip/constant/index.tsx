import { ReactNode } from "react";
import { TimekeepingDetails } from "../models/payrollDetails";
import { TableText } from "@/modules/main/Dashboard/components/TableText";
import { DateTimeUtils, formatNumber } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";

export const THIRTEENTH_MONTH_COLS = {
  MONTH: "Month",
  BASIC_SALARY: "Basic Salary",
  ABSENCE: "ABS",
  TARDY: "T",
  UNDERTIME: "UT",
  TOTAL_DEDUCTION: "Total Deductions",
  BASIC_SALARY_EARNED: "Basic Salary Earned",
} as const;

export const THIRTEENTH_COLS = {
  MONTHS: "Months",
  BASIC_SALARY: "Basic Salary",
  ABSENCE: "ABS",
  TARDY: "T",
  UNDERTIME: "UT",
  TOTAL_DEDUCTIONS: "Total Deductions",
  BASIC_SALARY_EARNED: "Basic Salary Earned",
} as const;

type Totals = {
  absences: number;
  tardy: number;
  undertime: number;
  regular: number;
  overtime: number;
  nightDiff: number;
  nightDiffOT: number;
};
type ColumnConfig = {
  key: string;
  header: string;
  tooltip?: string;
  accessor: (row: TimekeepingDetails) => ReactNode;
  footer?: (totals: Totals) => ReactNode;
};

export const formatWithDash = (value?: number | string) => {
  if (value === undefined || value === null || value === "") return "-";

  const num = Number(value);
  return isNaN(num) || num === 0 ? "-" : formatNumber(num);
};
export const TIMEKEEPING_COLS: ColumnConfig[] = [
  {
    key: "date",
    header: "Date",
    accessor: (row) => <TableText>{DateTimeUtils.getIsoToWordDayDate(row.workDate)}</TableText>,
  },
  {
    key: "dayType",
    header: "DT",
    tooltip: "Day Type",
    accessor: (row) => (
      <TableText tooltip={row.dayType?.type || ""}>
        {(row.dayType?.type || "")
          .split(" ")
          .map((w: string) => w.charAt(0))
          .join("")}
      </TableText>
    ),
  },
  {
    key: "schedule",
    header: "Schedule",
    accessor: (row) => <TableText>{toTitleCase(row.schedule?.name)}</TableText>,
  },
  {
    key: "timeIn",
    header: "Time In",
    accessor: (row) => <TableText>{DateTimeUtils.timeSecondsToUnits(row.actualTimeIn)}</TableText>,
  },
  {
    key: "timeOut",
    header: "Time Out",
    accessor: (row) => <TableText>{DateTimeUtils.timeSecondsToUnits(row.actualTimeOut)}</TableText>,
  },
  {
    key: "leaveType",
    header: "LT",
    tooltip: "Leave Type",
    accessor: (row) => <TableText>{formatWithDash(row.leave?.leave)}</TableText>,
  },
  {
    key: "leaveCount",
    header: "LO",
    tooltip: "Leave Option",
    accessor: (row) => <TableText>{formatWithDash(row.leave?.count)}</TableText>,
    footer: () => <TableText variant="bold">Total</TableText>,
  },
  {
    key: "absences",
    header: "ABS",
    tooltip: "Absence",
    accessor: (row) => <TableText>{formatWithDash(row.deduction?.absences)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.absences)}</TableText>,
  },
  {
    key: "tardy",
    header: "T",
    tooltip: "Tardy",
    accessor: (row) => <TableText>{formatWithDash(row.deduction?.tardy)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.tardy)}</TableText>,
  },
  {
    key: "undertime",
    header: "UT",
    tooltip: "Undertime",
    accessor: (row) => <TableText>{formatWithDash(row.deduction?.undertime)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.undertime)}</TableText>,
  },
  {
    key: "regular",
    header: "REG",
    tooltip: "Regular",
    accessor: (row) => <TableText>{formatWithDash(row.dayType?.hourType?.regular)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.regular)}</TableText>,
  },
  {
    key: "overtime",
    header: "OT",
    tooltip: "Overtime",
    accessor: (row) => <TableText>{formatWithDash(row.dayType?.hourType?.overtime)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.overtime)}</TableText>,
  },
  {
    key: "nightDiff",
    header: "ND",
    tooltip: "Night Differential",
    accessor: (row) => <TableText>{formatWithDash(row.dayType?.hourType?.nightDifferential)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.nightDiff)}</TableText>,
  },
  {
    key: "nightDiffOT",
    header: "NDOT",
    tooltip: "Night Differential Overtime",
    accessor: (row) => <TableText>{formatWithDash(row.dayType?.hourType?.nightDifferentialOvertime)}</TableText>,
    footer: (totals) => <TableText variant="bold">{formatWithDash(totals.nightDiffOT)}</TableText>,
  },
];
