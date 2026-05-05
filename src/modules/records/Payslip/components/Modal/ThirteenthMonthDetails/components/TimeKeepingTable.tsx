import { THIRTEENTH_COLS } from "@/modules/records/Payslip/constant";
import { usePayslipData } from "@/modules/records/Payslip/hooks/usePayslipQuery";
import { Box, Card, Flex, Stack, Table, Text, Tooltip } from "@mantine/core";
import { numberToWords } from "@shared/utils";
import { DateTimeUtils, formatNumber } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";

export default function TimeKeepingTable({ id }: { id: number }) {
  const { payrollDetails, payrollDetailsQuery } = usePayslipData(id);

  if (payrollDetailsQuery.isLoading) return <Text>Loading...</Text>;
  if (payrollDetailsQuery.isError) return <Text>Error loading timesheet</Text>;
  if (!payrollDetails || !payrollDetails.employees?.length) return <Text>No details found</Text>;

  const employee = payrollDetails.employees[0];

  const columns = [
    {
      label: THIRTEENTH_COLS.MONTHS,
      key: "workDate",
      render: (row: any) => DateTimeUtils.getIsoToWordDayDate(row.workDate),
    },
    {
      label: THIRTEENTH_COLS.BASIC_SALARY,
      key: "dayType.type",
      render: (row: any) => {
        const value = row.dayType?.type || "";
        const abbreviation = value
          .split(" ")
          .map((word: string) => word.charAt(0))
          .join("");

        return (
          <Tooltip label={value} withArrow>
            <span>{abbreviation}</span>
          </Tooltip>
        );
      },
    },
    {
      label: THIRTEENTH_COLS.ABSENCE,
      key: "deduction.absences",
      render: (row: any) => formatNumber(Number(row.deduction?.absences)),
    },
    {
      label: THIRTEENTH_COLS.TARDY,
      key: "deduction.tardy",
      render: (row: any) => formatNumber(Number(row.deduction?.tardy)),
    },
    {
      label: THIRTEENTH_COLS.UNDERTIME,
      key: "deduction.undertime",
      render: (row: any) => formatNumber(Number(row.deduction?.undertime)),
    },
    {
      label: THIRTEENTH_COLS.TOTAL_DEDUCTIONS,
      key: "dayType.hourType.regular",
      render: (row: any) => formatNumber(Number(row.dayType?.hourType?.regular)),
    },
    {
      label: THIRTEENTH_COLS.BASIC_SALARY_EARNED,
      key: "dayType.hourType.overtime",
      render: (row: any) => formatNumber(Number(row.dayType?.hourType?.overtime)),
    },
  ];

  const totals = employee.timekeepingDetails.reduce(
    (timeKeepingDetail, detail) => {
      timeKeepingDetail.absences += detail.deduction?.absences || 0;
      timeKeepingDetail.tardy += detail.deduction?.tardy || 0;
      timeKeepingDetail.undertime += detail.deduction?.undertime || 0;
      timeKeepingDetail.regular += detail.dayType?.hourType?.regular || 0;
      timeKeepingDetail.overtime += detail.dayType?.hourType?.overtime || 0;
      timeKeepingDetail.nightDiff += detail.dayType?.hourType?.nightDifferential || 0;
      timeKeepingDetail.nightDiffOT += detail.dayType?.hourType?.nightDifferentialOvertime || 0;
      return timeKeepingDetail;
    },
    {
      absences: 0,
      tardy: 0,
      undertime: 0,
      regular: 0,
      overtime: 0,
      nightDiff: 0,
      nightDiffOT: 0,
    }
  );

  const totalTimeKeepingMap: Record<string, number | string> = {
    [THIRTEENTH_COLS.MONTHS]: "Total",
    [THIRTEENTH_COLS.BASIC_SALARY]: totals.nightDiffOT,
    [THIRTEENTH_COLS.ABSENCE]: totals.absences,
    [THIRTEENTH_COLS.TARDY]: totals.tardy,
    [THIRTEENTH_COLS.UNDERTIME]: totals.undertime,
    [THIRTEENTH_COLS.TOTAL_DEDUCTIONS]: totals.regular,
    [THIRTEENTH_COLS.BASIC_SALARY_EARNED]: totals.nightDiff,
  };

  return (
    <Box className="mb-5 h-full">
      <Card className="border border-[#A8A8A8] p-0">
        <Card className="border border-[#A8A8A8] p-0 overflow-x-auto">
          <Table>
            <Table.Thead>
              <Table.Tr>
                {columns.map((col) => (
                  <Table.Th key={col.label}>
                    <span className="text-[13px] text-[#6D6D6D]">{col.label}</span>
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {employee.timekeepingDetails.map((item, idx) => (
                <Table.Tr key={idx} className="border-none">
                  {columns.map((col) => (
                    <Table.Td key={col.label}>
                      <span className="text-[13px] text-[#6D6D6D] whitespace-nowrap">{col.render(item)}</span>
                    </Table.Td>
                  ))}
                </Table.Tr>
              ))}

              <Table.Tr className="border-t border-[#A8A8A8]">
                {columns.map((col) => (
                  <Table.Td key={col.label}>
                    <span className="text-[13px] text-[#6D6D6D] whitespace-nowrap">
                      {typeof totalTimeKeepingMap[col.label] === "number"
                        ? formatNumber(totalTimeKeepingMap[col.label] as number)
                        : totalTimeKeepingMap[col.label]}
                    </span>
                  </Table.Td>
                ))}
              </Table.Tr>
            </Table.Tbody>
          </Table>
          <Stack className="border-t border-[#A8A8A8] p-3 gap-10">
            <Flex className="justify-between items-center">
              <Text className="text-[#6D6D6D] font-semibold text-[13px] ">13th Month Pay</Text>
              <Text className="text-[#6D6D6D] font-semibold text-[13px] text-end">
                {formatNumber(payrollDetails.employees[0].netPay)}
              </Text>
            </Flex>
            <Text className="italic text-xs text-right text-[#6D6D6D]">
              {toTitleCase(numberToWords(Number(payrollDetails.employees[0].netPay.toFixed(2))))}
            </Text>
          </Stack>
        </Card>
      </Card>
    </Box>
  );
}
