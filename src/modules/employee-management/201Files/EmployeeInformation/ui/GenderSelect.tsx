import { Flex, SegmentedControl, SegmentedControlProps, Stack, Text } from "@mantine/core";

interface Props extends SegmentedControlProps {
  label: string;
  isWithAsterisk?: boolean;
}
export function GenderSelector(props: Props) {
  return (
    <Stack gap={1} className="w-full">
      <Flex>
        <Text children={props.label} className="text-[var(--dark-gray)]" />
        {props.isWithAsterisk && <Text children="*" className="text-[var(--red)]" />}
      </Flex>
      <SegmentedControl
        color="var(--primary-blue)"
        fullWidth
        size="md"
        className="rounded-lg"
        classNames={{
          root: "border border-gray-300 bg-[var(--white)] ",
        }}
        styles={{
          root: { padding: 0 },
          label: { fontSize: 14, fontWeight: 500, padding: "12px 0" },
          indicator: { padding: "0 4px " },
        }}
        {...props}
      />
    </Stack>
  );
}
