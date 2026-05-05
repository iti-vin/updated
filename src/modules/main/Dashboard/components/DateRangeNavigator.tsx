import { ActionIcon, Box, Flex, Text } from "@mantine/core";
import { DateTimeUtils, AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useDashboardStore } from "../store";

export default function DateRangeNavigator() {
  const { currentDate, shiftWeek } = useDashboardStore();

  const { dateFrom, dateTo } = DateTimeUtils.getWeekRangeParams(currentDate);

  const weekRangeLabel = AbbreviatedMonthDateRange(dateFrom, dateTo);

  return (
    <Flex className="gap-2 items-center">
      <ActionIcon
        variant="default"
        radius="md"
        size="lg"
        onClick={() => shiftWeek("prev")}
        className="border border-[#A8A8A8]">
        <IconChevronLeft size={18} color="#6D6D6D" />
      </ActionIcon>

      <Box className="border border-[#A8A8A8] py-1 px-2 rounded-md w-[210px] flex items-center justify-center">
        <Text className="font-medium text-sm text-[#6D6D6D] text-center">{weekRangeLabel}</Text>
      </Box>

      <ActionIcon
        variant="default"
        radius="md"
        size="lg"
        onClick={() => shiftWeek("next")}
        className="border border-[#A8A8A8]">
        <IconChevronRight size={18} color="#6D6D6D" />
      </ActionIcon>
    </Flex>
  );
}
