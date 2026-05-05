import { Stack, StackProps } from "@mantine/core";
import { ReactNode } from "react";

interface Props extends StackProps {
  children: ReactNode;
}
export default function index({ children, ...props }: Props) {
  return (
    <Stack className="w-full h-full" pos="relative" {...props}>
      {children}
    </Stack>
  );
}
