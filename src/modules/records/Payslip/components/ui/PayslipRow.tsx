import { Flex, Text } from "@mantine/core";
import { formatNumber } from "@shared/utils/DateTimeUtils";

export type RowData = {
  label: string;
  hours?: number | null;
  amount?: number | null;
};

interface HeaderRowProps {
  isHeader: true;
  first: string;
  second: string;
  third: string;
}

interface BodyRowProps extends RowData {
  isHeader?: false;
}

type PayslipRowProps = HeaderRowProps | BodyRowProps;

export function PayslipRow(props: PayslipRowProps) {
  const commonClass = "text-sm w-1/3 text-[#6D6D6D]";

  if (props.isHeader) {
    return (
      <Flex justify="space-between" className="border-b border-[#A8A8A8] px-4 py-2">
        <Text className={`${commonClass} font-semibold`}>{props.first}</Text>
        <Text className={`${commonClass} text-center font-semibold`}>{props.second}</Text>
        <Text className={`${commonClass} text-right font-semibold`}>{props.third}</Text>
      </Flex>
    );
  }

  return (
    <Flex justify="space-between" className="px-4">
      <Text className={commonClass}>{props.label}</Text>
      <Text className={`${commonClass} text-center`}>{props.hours != null ? formatNumber(props.hours) : ""}</Text>
      <Text className={`${commonClass} text-right`}>{props.amount && props.amount !== 0 ? `₱${formatNumber(props.amount)}` : formatNumber(0)}</Text>
    </Flex>
  );
}
