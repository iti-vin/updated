import { Divider, Stack, Text } from "@mantine/core";
import { ReactNode } from "react";
interface Props {
  label: string;
  divider?: boolean;
  children: ReactNode;
}
export function FormContainer({ ...props }: Props) {
  return (
    <Stack gap={24}>
      <Text className="text-[var(--dark-gray)] font-semibold text-lg" children={props.label} />
      <Stack gap={24} children={props.children} />
      {props.divider && <Divider />}
    </Stack>
  );
}
