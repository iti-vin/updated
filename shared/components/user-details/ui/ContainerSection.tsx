import { Stack } from "@mantine/core";
import { ReactNode } from "react";

interface ContainerSectionProps {
  children: ReactNode;
}

export default function ContainerSection({ children }: ContainerSectionProps) {
  return <Stack className="border border-[#CCCCCC] p-6 gap-6 rounded-2xl shadow-sm">{children}</Stack>;
}
