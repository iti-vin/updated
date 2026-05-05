import { Text } from "@mantine/core";
import { statusColors } from "@shared/assets/types/Global";

interface StatusChipProps {
  value: string | boolean;
}
export default function StatusChip({ value }: StatusChipProps) {
  const statusInfo = statusColors.find((item) => value === item.status);
  return (
    <Text
      className="text-center items-center text-[13px] rounded-xl p-1.5 max-h-14"
      style={{ background: statusInfo?.color, color: "white" }}>
      {value}
    </Text>
  );
}
