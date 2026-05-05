import { Stack, Text } from "@mantine/core";

export function InfoLabelValue({ label, value }: { label: string; value: string }) {
  return (
    <Stack gap={2}>
      <Text c="var(--grayish)" className="font-medium text-xs lg:text-[13px]">
        {label}
      </Text>
      <Text c="var(--dark-gray)" className="font-medium text-sm lg:text-[15px]">
        {value}
      </Text>
    </Stack>
  );
}
