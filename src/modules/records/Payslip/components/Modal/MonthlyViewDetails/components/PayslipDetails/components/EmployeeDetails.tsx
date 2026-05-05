import { Flex } from "@mantine/core";
import { DetailsField } from "../../../../../ui/DetailsField";
import useMonthlyPayslipRecords from "@/modules/records/Payslip/utils/useMonthlyPaylipRecords";

export default function EmployeeDetails({ id }: { id: number }) {
  const { employeeWorkData, timeKeeping } = useMonthlyPayslipRecords();
  const { employeeName, employeeDesignation, employeeDepartment } = employeeWorkData({ id });
  const { payPeriod, payOutDate, daysWorked } = timeKeeping({ id });

  const leftTableData = [
    {
      label: "Employee Name:",
      value: employeeName,
    },
    {
      label: "Position:",
      value: employeeDesignation,
    },
    {
      label: "Department:",
      value: employeeDepartment,
    },
  ];

  const rightTableData = [
    { label: "Pay Period:", value: payPeriod },
    {
      label: "Days Worked:",
      value: daysWorked,
    },
    {
      label: "Payout Date:",
      value: payOutDate,
    },
  ];

  return (
    <div className="flex flex-col h-full w-full gap-7 text-[#6D6D6D]">
      <Flex gap={16}>
        <DetailsField data={leftTableData} />
        <DetailsField data={rightTableData} />
      </Flex>
    </div>
  );
}
