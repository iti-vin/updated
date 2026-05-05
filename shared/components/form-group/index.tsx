import { Flex, FlexProps } from "@mantine/core";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren, FlexProps {
  gap?: number;
}

export function FormGroup({ children, gap = 16, ...props }: Props) {
  return (
    <Flex
      direction={{ base: "column", sm: "row" }}
      justify="space-between"
      align="start"
      className="w-full"
      gap={gap}
      {...props}>
      {children}
    </Flex>
  );
}
