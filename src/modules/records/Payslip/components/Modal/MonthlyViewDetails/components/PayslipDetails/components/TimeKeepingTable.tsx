import { TableText } from "@/modules/main/Dashboard/components/TableText";
import { TIMEKEEPING_COLS } from "@/modules/records/Payslip/constant";
import { usePayslipData } from "@/modules/records/Payslip/hooks/usePayslipQuery";
import { Box, Card, Collapse, Group, Table, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function TimeKeepingTable({ id }: { id: number }) {
  const [opened, { toggle }] = useDisclosure(false);
  const { payrollDetails, payrollDetailsQuery } = usePayslipData(id);

  if (payrollDetailsQuery.isLoading) return <Text>Loading...</Text>;
  if (payrollDetailsQuery.isError) return <Text>Error loading timesheet</Text>;
  if (!payrollDetails || !payrollDetails.employees?.length) return <Text>No details found</Text>;

  const employee = payrollDetails.employees[0];

  const totals = employee.timekeepingDetails.reduce(
    (total, detail) => {
      total.absences += detail.deduction?.absences || 0;
      total.tardy += detail.deduction?.tardy || 0;
      total.undertime += detail.deduction?.undertime || 0;
      total.regular += detail.dayType?.hourType?.regular || 0;
      total.overtime += detail.dayType?.hourType?.overtime || 0;
      total.nightDiff += detail.dayType?.hourType?.nightDifferential || 0;
      total.nightDiffOT += detail.dayType?.hourType?.nightDifferentialOvertime || 0;
      return total;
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

  return (
    <Box className="mb-5 h-full">
      <Group mb={5}>
        <Group onClick={toggle} className="text-[#559CDA] font-semibold text-[15px] gap-0 cursor-pointer">
          <span>{opened ? <ChevronUp /> : <ChevronDown />}</span>
          <Text className="capitalize"> Show Timesheet</Text>
        </Group>
      </Group>

      <Collapse in={opened}>
        <Card className="border border-[#A8A8A8] p-0">
          <Text className=" text-[#6D6D6D] font-semibold text-sm px-2 py-[7.5px]">TimeKeeping</Text>
          <Card className="border-t border-[#A8A8A8] p-0 overflow-x-auto">
            <Table>
              <Table.Thead>
                <Table.Tr>
                  {TIMEKEEPING_COLS.map((col) => (
                    <Table.Th key={col.key}>
                      <TableText variant="header" tooltip={col.tooltip}>
                        {col.header}
                      </TableText>
                    </Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>

              <Table.Tbody>
                {employee.timekeepingDetails.map((row, idx) => (
                  <Table.Tr key={idx}>
                    {TIMEKEEPING_COLS.map((col, index) => (
                      <Table.Td key={index}>{col.accessor(row)}</Table.Td>
                    ))}
                  </Table.Tr>
                ))}

                {/* Totals Row */}
                <Table.Tr className="border-none">
                  {TIMEKEEPING_COLS.map((col, index) => (
                    <Table.Td key={index}>{col.footer ? col.footer(totals) : null}</Table.Td>
                  ))}
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </Card>
        </Card>
      </Collapse>
    </Box>
  );
}
