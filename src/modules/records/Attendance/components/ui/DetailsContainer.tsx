import { Stack, Text } from "@mantine/core";
import { ReactNode } from "react";

interface IDetailsContainer {
  label: string;
  children: ReactNode;
}

export default function DetailsContainer({ label, children }: IDetailsContainer) {
  return (
    <Stack className="w-full h-full border border-[#A8A8A8] rounded-xl p-6 gap-6">
      <Text className="text-[#6D6D6D] font-semibold text-[18px]">{label}</Text>
      {children}
    </Stack>
  );
}
