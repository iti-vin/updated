import { Text } from "@mantine/core";
import { badgeType, BadgeType } from "../../constant";

interface BadgeProps {
  label: string | undefined;
  type: BadgeType;
  color?: string;
  bgColor?: string;
}

export default function Badge({ label, type, color, bgColor }: BadgeProps) {
  const baseStyle = "text-center text-xs font-medium";

  if (type === badgeType.leaveType) {
    return (
      <Text className={`${baseStyle} rounded-[4px] py-1 px-4 shadow-sm`} style={{ color, background: bgColor }}>
        {label}
      </Text>
    );
  }

  return (
    <Text className={`${baseStyle} rounded-full px-3 py-1 text-white`} style={{ background: bgColor }}>
      {label}
    </Text>
  );
}
