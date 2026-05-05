import { Stack, Text } from "@mantine/core";
import useMonthlyPayslipRecords, { CompanyDetailsProps } from "../utils/useMonthlyPaylipRecords";

export default function CompanyDetails({ employeeId }: CompanyDetailsProps) {
  const { companyRecords } = useMonthlyPayslipRecords();

  const { companyName, companyAddress, companyContact } = companyRecords({ employeeId });

  return (
    <Stack className="gap-1 text-center">
      <Text className="font-bold text-xl text-[#6D6D6D]">{companyName}</Text>
      <Text className="font-medium text-sm text-[#6D6D6D]">{companyAddress}</Text>
      <Text className="font-medium text-sm text-[#6D6D6D]">{companyContact}</Text>
    </Stack>
  );
}
