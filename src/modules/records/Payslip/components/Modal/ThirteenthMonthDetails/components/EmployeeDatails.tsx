import { Flex, Text } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { usePayslipData } from "@/modules/records/Payslip/hooks/usePayslipQuery";
import { DetailsField } from "../../../ui/DetailsField";

export default function EmployeeDetails({ id }: { id: number }) {
  const { payrollDetails, payrollDetailsQuery, workInformation, workInformationQuery } = usePayslipData(id);

  if (payrollDetailsQuery.isLoading || workInformationQuery.isLoading) return <Text>Loading...</Text>;
  if (payrollDetailsQuery.isError || workInformationQuery.isError) return <Text>Error loading employee data</Text>;
  if (!payrollDetails?.employees?.length || !workInformation?.personalInformation) return <Text>No details found</Text>;

  if (!payrollDetails) return <Text>No details found</Text>;

  const totalWorkedDays = payrollDetails.employees[0].timekeepingDetails.filter(
    (d) => d.dayType.type === "Regular Day" || d.dayType.type === "Legal Holiday"
  ).length;

  const daysPresent = payrollDetails.employees[0].timekeepingDetails.filter(
    (d) => (d.dayType.type === "Regular Day" || d.dayType.type === "Legal Holiday") && d.dayType.hourType.regular > 0
  ).length;

  const leftTableData = [
    {
      label: "Employee Name:",
      value:
        `${toTitleCase(workInformation?.personalInformation.name.firstName ?? "")} ${toTitleCase(
          workInformation?.personalInformation.name.lastName ?? ""
        )}`.trim() || "N/A",
    },
    {
      label: "Position:",
      value: toTitleCase(workInformation?.workInformation?.designation.name ?? "") || "N/A",
    },
    {
      label: "Department:",
      value: toTitleCase(workInformation?.workInformation.department.name ?? "") || "N/A",
    },
  ];

  const rightTableData = [
    { label: "Computation:", value: payrollDetails.timekeeping.cutOff.period.name },
    {
      label: "Pay Pedriod:",
      value: `${daysPresent} of ${totalWorkedDays} `,
    },
    {
      label: "Payout Date:",
      value: DateTimeUtils.getIsoDateWord(payrollDetails.employees[0]?.timekeepingDetails[0]?.workDate),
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
