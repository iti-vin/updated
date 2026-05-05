import { Text } from "@mantine/core";
import { ReactNode } from "react";

export const getTimeSheetHeaderStyle = (title: ReactNode) => {
  return <Text className="text-[#6D6D6D] font-semibold text-sm">{title}</Text>;
};
