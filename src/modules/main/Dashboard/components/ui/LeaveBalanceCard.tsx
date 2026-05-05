import { Box, Flex, Text } from "@mantine/core";
import { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  label: string;
  value: number;
  onClick: () => void;
}

export function LeaveBalanceCard({ ...props }: Props) {
  return (
    <Flex
      onClick={props.onClick}
      className="bg-[var(--light-blue)] items-center max-h-20 rounded-[10.29px] overflow-hidden w-full">
      <Box className="bg-[var(--primary-blue)] p-4 rounded-[12.55px]">{props.icon}</Box>
      <Flex className="flex-1 justify-between items-center px-[15.43px]">
        <Text children={props.label} className="text-[var(--dark-gray)] font-semibold text-[15.43px]" />
        <Text children={props.value} className="text-[var(--primary-blue)] font-semibold text-[28.29px]" />
      </Flex>
    </Flex>
  );
}
