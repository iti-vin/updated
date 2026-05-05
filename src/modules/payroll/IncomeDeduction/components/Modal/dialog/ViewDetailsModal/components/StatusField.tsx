import { Stack, Text } from "@mantine/core";

interface StatusFieldProps {
  label: string;
  value: string;
}
export function StatusField({ label, value }: StatusFieldProps) {
  return (
    <Stack gap={1}>
      <Text className="text-[#6D6D6D] font-medium text-[16px]">{label}</Text>
      <Text className="text-[#EBF6FA] py-[10px] px-4 poppins bg-[#559CDA] rounded-lg">{value}</Text>
    </Stack>
  );
}
