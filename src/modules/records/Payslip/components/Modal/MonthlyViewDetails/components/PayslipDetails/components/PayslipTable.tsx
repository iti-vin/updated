import { usePayslipDataMapping } from "@/modules/records/Payslip/hooks/payslipDataMapping";
import { PayslipRow } from "@/modules/records/Payslip/components/ui/PayslipRow";
import { Box, Flex, Stack, Text } from "@mantine/core";
import { usePayslipData } from "@/modules/records/Payslip/hooks/usePayslipQuery";
import FooterField from "@/modules/records/Payslip/components/ui/FooterField";

export default function PayslipTable({ id }: { id: number }) {
  const { payrollDetails } = usePayslipData(id);

  const { earnings, deductions, totals, netPayAmount, netPayWord } = usePayslipDataMapping(payrollDetails);

  return (
    <Stack>
      <Box className="flex flex-row w-full">
        <Box className="flex flex-col justify-between w-1/2 border border-[#A8A8A8]">
          <Stack className="pb-20">
            <PayslipRow isHeader first="Earnings" second="Hours" third="Amount" />

            {earnings.map((row, index) => (
              <PayslipRow key={index} {...row} />
            ))}
          </Stack>
          <FooterField label="Total Earnings" value={totals.earning} />
        </Box>

        <Box className="flex flex-col justify-between w-1/2 border border-[#A8A8A8] border-l-0">
          <Stack className="pb-20">
            <PayslipRow isHeader first="Deductions" second="Hours/Minutes" third="Amount" />
            {deductions.map((row, index) => (
              <PayslipRow key={index} {...row} />
            ))}
          </Stack>

          <FooterField label="Total Deductions" value={totals.deduction} />
        </Box>
      </Box>

      <Box className="w-full flex justify-end">
        <Stack gap={0} className="w-1/2 px-4">
          <Flex justify="space-between">
            <Text className="text-sm font-semibold text-[#6D6D6D]">Net Pay</Text>
            <Text className="text-sm font-semibold text-[#6D6D6D]">{netPayAmount}</Text>
          </Flex>
          <Text className="italic text-xs text-right text-[#6D6D6D]">{netPayWord}</Text>
        </Stack>
      </Box>
    </Stack>
  );
}
