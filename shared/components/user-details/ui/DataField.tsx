import { Stack, Text } from "@mantine/core";
import { ReactNode } from "react";

interface IDataField {
  label: string;
  value?: string | ReactNode;
}
export default function DataField({ label = "Enter label", value }: IDataField) {
  return (
    <Stack className="gap-2">
      <Text className="text-[#969696] font-medium text-[13px]">{!label ? "Enter label" : label}</Text>
      <Text className="text-[#6D6D6D] font-medium text-[15px]">{!value ? "" : value}</Text>
    </Stack>
  );
}
