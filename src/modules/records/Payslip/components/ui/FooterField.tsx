import { Flex, Text } from "@mantine/core";

export interface FooterFieldProps {
  label: string;
  value: string | number;
}

export default function FooterField({ label, value }: FooterFieldProps) {
  return (
    <Flex justify="space-between" className="px-4 py-2 border-t border-[#A8A8A8]">
      <Text className="font-semibold text-sm text-[#6D6D6D]">{label}</Text>
      <Text className="font-semibold text-sm text-[#6D6D6D]">₱{value}</Text>
    </Flex>
  );
}
