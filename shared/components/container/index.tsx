import { Stack, Text } from "@mantine/core";
import { ReactNode } from "react";

interface ContainerProps {
  label: string;
  children: ReactNode;
}
export function Container({ label, children }: ContainerProps) {
  return (
    <Stack className="w-full h-auto border border-[#A8A8A8] rounded-xl p-6 gap-6 shadow-sm">
      <Text className="text-[#6D6D6D] font-semibold text-lg poppins">{label}</Text>
      <Stack className="gap-5 h-fit">{children}</Stack>
    </Stack>
  );
}
