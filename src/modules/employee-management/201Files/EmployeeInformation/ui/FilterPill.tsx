import { Flex, Pill, Text } from "@mantine/core";

interface FilterChipProps {
  label?: string;
  value: string;
  onRemove(): void;
}

export function FilterPill({ label, value, onRemove }: FilterChipProps) {
  return (
    <Flex direction="row" justify="start" align="center" gap={7} mx={8} className="w-auto h-full">
      {label && <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">{label}:</Text>}
      <Pill
        withRemoveButton
        onRemove={onRemove}
        classNames={{
          root: "bg-[#eeeeee] border-[#a8a8a8] border w-full",
          label: "text-[#6D6D6D] font-semibold",
        }}>
        {value}
      </Pill>
      <Text size="xl" c="#eeeeee">
        |
      </Text>
    </Flex>
  );
}
