import { DefaultMantineColor, StyleProp, Text } from "@mantine/core";

interface StatusFieldProps {
  status: string;
  bg: StyleProp<DefaultMantineColor> | undefined;
}

export default function StatusField(props: StatusFieldProps) {
  return (
    <Text
      size="md"
      bg={props.bg}
      className="text-sm lg:text-[15px] text-white px-4 gap-1 rounded-md py-[8px]"
      children={props.status}
      fw={100}
    />
  );
}
