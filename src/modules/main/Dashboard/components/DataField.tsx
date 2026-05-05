import { Flex, Text } from "@mantine/core";
import { ReactNode } from "react";

export interface IDataField {
  label: ReactNode;
  value: ReactNode;
}

export default function DataField({ label, value }: IDataField) {
  return (
    <Flex className="gap-[7px] items-center">
      <Text className="text-[#666666] font-semibold text-xs">{label}</Text>
      <Text className="text-[#666666] font-normal text-xs">{value}</Text>
    </Flex>
  );
}
