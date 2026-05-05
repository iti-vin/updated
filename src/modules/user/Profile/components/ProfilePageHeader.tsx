import { Stack, Text } from "@mantine/core";

interface Props {
  title: string;
  subtitle: string;
}
export function ProfilePageHeader({ ...props }: Props) {
  return (
    <Stack gap={4}>
      <Text children={props.title} className="text-[var(--dark-gray)] font-semibold text-[22px]" />
      <Text children={props.subtitle} className="text-[var(--grayish)] font-medium text-lg" />
    </Stack>
  );
}
