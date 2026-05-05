import { Group, Text } from "@mantine/core";
interface ILabelClear {
  label?: string;
  onClick?: () => void;
  value?: string | string[];
}
export default function DrawerFieldLabelWithClear({ label = "", onClick, value }: ILabelClear) {
  const hasValue = Array.isArray(value)
    ? value.length > 0
    : typeof value === "string"
      ? value.trim().length > 0
      : false;

  return (
    <Group justify="space-between">
      <Text className="text-[#747474] text-sm font-bold">{label}</Text>
      {hasValue && (
        <Text className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer" onClick={onClick}>
          Clear
        </Text>
      )}
    </Group>
  );
}
