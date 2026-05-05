import { Box, Flex, Stack, Text } from "@mantine/core";
import { IconExclamationCircle } from "@tabler/icons-react";

interface Props {
  label: string;
  value: string | number | any;
}

function TextVal({ value }: { value: string }) {
  return <Text className="text-[var(--dark-gray)] text-[15px] font-medium">{value}</Text>;
}

function NoData() {
  return (
    <Flex className="items-center gap-2">
      <IconExclamationCircle color="var(--red)" size={18} />
      <TextVal value="No data" />
    </Flex>
  );
}

export function InfoItem({ ...props }: Props) {
  return (
    <Stack className="w-full">
      <Text children={props.label} className="text-[var(--grayish)] font-medium text-[13px]" />
      <Box children={props.value === "" ? <NoData /> : <TextVal value={props.value} />} />
    </Stack>
  );
}
