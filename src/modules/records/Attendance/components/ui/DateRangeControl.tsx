import { ActionIcon, Box, Group, Text } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { IDateRange } from "../../models/response/cuttOff.types";
import { getNextCutoff } from "../../utils/getNextCutOff";

interface IDateRangeControl {
  value: IDateRange;
  onChange: (range: IDateRange) => void;
  isDisabledNext?: boolean;
  frequency: string;
}

export default function DateRangeControl({ value, onChange, isDisabledNext = false, frequency }: IDateRangeControl) {
  const { dateFrom, dateTo } = value;
  const rangeLabel = AbbreviatedMonthDateRange(dateFrom, dateTo);

  const handleShift = (direction: "prev" | "next") => {
    const newRange = getNextCutoff(value, frequency, direction);
    onChange(newRange);
  };

  return (
    <Group gap="xs" className="w-full">
      <ActionIcon variant="default" radius="md" size="lg" onClick={() => handleShift("prev")}>
        <IconChevronLeft size={18} color="#96969680" />
      </ActionIcon>

      <Box className="border border-[#96969680] py-1 px-2 rounded-md flex-1 md:flex-none md:w-[210px] md:flex-row">
        <Text className="font-medium text-sm text-[#6D6D6D] text-center">{rangeLabel}</Text>
      </Box>

      <ActionIcon disabled={isDisabledNext} variant="default" radius="md" size="lg" onClick={() => handleShift("next")}>
        <IconChevronRight size={18} color="#96969680" />
      </ActionIcon>
    </Group>
  );
}
