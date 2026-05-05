import { Group, Text } from "@mantine/core";
interface ILabelClear {
  label?: string;
  onClick?: () => void;
}
export default function LabelClear({ label = "", onClick }: ILabelClear) {
  return (
    <Group justify="space-between ">
      <Text className="text-[#6D6D6D] text-base font-semibold">{label}</Text>
      <Text className="text-[#559CDA] hover:text-[#559cdab6] text-[13px] font-medium cursor-pointer" onClick={onClick}>
        Clear
      </Text>
    </Group>
  );
}
