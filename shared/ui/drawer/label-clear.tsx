import { Group, Text } from "@mantine/core";
interface ILabelClear {
  label?: string;
  onClick?: () => void;
  value?: string;
}
export default function DrawerFieldLabelWithClear({ label = "", onClick, value }: ILabelClear) {
  return (
    <Group justify="space-between">
      <Text className="text-[#747474] text-sm font-bold">{label}</Text>
      {value != null && (
        <Text className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer" onClick={onClick}>
          Clear
        </Text>
      )}
    </Group>
  );
}
