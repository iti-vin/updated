import { Stack } from "@mantine/core";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {}

export default function ModalContainer(props: Props) {
  return (
    <Stack
      className="flex flex-col w-full h-full select-none poppins relative overflow-hidden"
      gap={0}
      p={0}
      style={{ color: "#6D6D6D" }}
      children={props.children}
    />
  );
}
