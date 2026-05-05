import { Box, Divider, Flex, ScrollArea, Stack, Text } from "@mantine/core";
import {
  IconCake,
  IconCalendar,
  IconCalendarStar,
  IconMapPin,
  IconPaperclip,
  IconSpeakerphone,
} from "@tabler/icons-react";
import { useDashboardQuery } from "../../hooks/useDashboardQuery";
import { getInitials, getOrdinal, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import iconCheers from "../../assets/icon/ph_cheers.png";
import iconHoliday from "../../assets/icon/icon-holiday.png";
import { IAnniversaries, IAnnouncements, ICelebrants, IHolidays } from "../../models/response";
import { EVENT_TYPE } from "../../constants";

export default function Events() {
  const { data: events } = useDashboardQuery({}).events;

  const celebrants = events?.celebrants ?? [];
  const anniversaries = events?.anniversaries ?? [];
  const currentYear = DateTimeUtils.getCurrYear();

  const announcements = events?.announcements ?? [];

  const holidays = events?.holidays ?? [];

  const groupedBirthdays = celebrants.reduce(
    (acc, item) => {
      const date = new Date(item.dateOfBirth);
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const key = `${month}-${day}`;

      if (!acc[key]) acc[key] = [];
      acc[key].push(item);

      return acc;
    },
    {} as Record<string, typeof celebrants>
  );

  const groupedAnniversaries = anniversaries.reduce(
    (acc, item) => {
      const year = item.numberOfYear;

      if (!acc[year]) acc[year] = [];
      acc[year].push(item);

      return acc;
    },
    {} as Record<number, typeof anniversaries>
  );

  const mergedItems = [
    ...announcements.map((item) => {
      const { month, day } = DateTimeUtils.getMonthDay(item.dateRange.dateFrom);
      const date = new Date(Number(currentYear), month, day);
      return {
        type: EVENT_TYPE.Announcement,
        date,
        data: item,
      };
    }),

    ...holidays.map((item) => {
      const { month, day } = DateTimeUtils.getMonthDay(item?.dateRange?.dateFrom || item?.date);
      const date = new Date(Number(currentYear), month, day);

      return {
        type: EVENT_TYPE.Holiday,
        date,
        data: item,
      };
    }),

    ...Object.entries(groupedBirthdays).map(([dateKey, group]) => {
      const [month, day] = dateKey.split("-").map(Number);

      return {
        type: EVENT_TYPE.Celebrants,
        date: new Date(Number(currentYear), month - 1, day),
        data: group,
      };
    }),

    ...Object.entries(groupedAnniversaries).map(([_, group]) => {
      const first = group[0];
      const { month, day } = DateTimeUtils.getMonthDay(first.date);
      const date = new Date(Number(currentYear), month, day);

      return {
        type: EVENT_TYPE.Anniversary,
        date,
        data: group,
      };
    }),
  ].sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <Stack className="w-full 2xl:w-[35%] h-full bg-white rounded-lg p-4 gap-5 shadow-md mb-3">
      <Flex justify="flex-start" gap={5}>
        <Text c="#6D6D6D" fw={600} fz={{ base: 13, md: 17 }}>
          Upcoming Events and Holidays
        </Text>
        <Text
          bg="#FF780033"
          c="#FF7800"
          fz={{ base: 10, md: 12 }}
          className="px-4 rounded-full font-bold flex items-center">
          {events?.eventCount || 0}
        </Text>
      </Flex>

      <ScrollArea className="h-full" type="auto">
        <Stack className="pr-3">
          {mergedItems.map((item, index) => {
            if (item.type === EVENT_TYPE.Announcement) {
              const group = item.data as IAnnouncements;

              return (
                <Box key={index}>
                  <Flex className="gap-5 items-center">
                    <Box className="w-[72px] h-[72px] flex flex-row items-center justify-center">
                      <Box className="bg-[#E0F1FE] rounded-full overflow-hidden w-[72px] h-[72px] flex items-center justify-center">
                        <IconSpeakerphone color="#559CDA" stroke={1.5} size={42} />
                      </Box>
                    </Box>

                    <Stack className="gap-[6px]">
                      <Text className="text-[#6D6D6D] text-base font-semibold">{group.name}</Text>
                      <Flex gap={8}>
                        <Flex gap={4} className="flex items-center">
                          <IconCalendar color="#6D6D6D" stroke={1.5} size={18} />
                          <Text className="text-[#969696]">
                            {MonthDateSameDay(group.dateRange.dateFrom, group.dateRange.dateTo)}
                          </Text>
                        </Flex>
                        <Flex gap={4} className="flex items-center">
                          {group.fileAttachment && (
                            <>
                              <IconPaperclip color="#6D6D6D" stroke={1.5} size={18} />
                              <Text className="text-[#969696]">
                                {group?.fileAttachment.length > 0
                                  ? `${group.fileAttachment.length} attachment(s)`
                                  : "No attachment"}
                              </Text>
                            </>
                          )}
                        </Flex>
                      </Flex>
                      {group.description && (
                        <Text className="text-[#969696] italic text-xs font-normal">{group.description} </Text>
                      )}
                    </Stack>
                  </Flex>

                  <Divider color="#CCCCCC" className="mt-[20.5px]" />
                </Box>
              );
            }

            if (item.type === EVENT_TYPE.Celebrants) {
              const group = item.data as ICelebrants[];
              const first = group[0];

              return (
                <Box key={index}>
                  {/* SINGLE */}
                  {group.length === 1 && (
                    <>
                      <Flex className="gap-5 items-center">
                        <Box className="bg-[#FFF5EE] rounded-full overflow-hidden w-[72px] h-[72px] flex items-center justify-center">
                          <IconCake color="#FFB6C1" stroke={1.5} size={42} />
                        </Box>
                        <Stack className="gap-[6px]">
                          <Text className="text-base text-[#6D6D6D]">
                            Happy Birthday,{" "}
                            <span className="font-bold">
                              {toTitleCase(first.lastName)}, {toTitleCase(first.firstName)} {first.suffix ?? ""}{" "}
                              {toTitleCase(first.middleName ?? "")}
                            </span>
                          </Text>
                          <Flex gap={4} className="flex items-center">
                            <IconCalendar color="#6D6D6D" stroke={1.5} size={18} />
                            <Text className="text-[#969696]">
                              {DateTimeUtils.getMonthDayOnly(first.dateOfBirth)}, {currentYear}
                            </Text>
                          </Flex>
                        </Stack>
                      </Flex>
                    </>
                  )}

                  {/* MULTIPLE */}
                  {group.length > 1 && (
                    <Flex className="gap-5 items-center">
                      <Box className="w-[72px] h-[72px] flex flex-row items-center justify-center">
                        <Box className=" bg-[#FFF5EE] overflow-hidden rounded-full w-[39px] h-[39px] flex items-center justify-center">
                          <IconCake color="#FFB6C1" stroke={1.5} size={42} />
                        </Box>
                        <Box className="bg-[#FFE6E3] w-[33px] h-[33px] rounded-full flex items-center justify-center -translate-x-1 ">
                          <Text className="font-semibold text-base text-[#FF4B34]">+{group.length - 1}</Text>
                        </Box>
                      </Box>

                      <Stack className="gap-[6px]">
                        <Text className="text-base text-[#6D6D6D] font-semibold">
                          {group.length} people <span className="font-normal">are celebrating their birthdays</span>
                        </Text>
                        <Flex gap={4} className="flex items-center">
                          <IconCalendar color="#6D6D6D" stroke={1.5} size={18} />
                          <Text className="text-[#969696]">
                            {DateTimeUtils.getMonthDayOnly(first.dateOfBirth)}, {currentYear}
                          </Text>
                        </Flex>
                      </Stack>
                    </Flex>
                  )}

                  <Divider color="#CCCCCC" className="mt-[20.5px]" />
                </Box>
              );
            }

            if (item.type === EVENT_TYPE.Anniversary) {
              const group = item.data as IAnniversaries[];
              const first = group[0];

              return (
                <Box key={index}>
                  {/* SINGLE */}
                  {group.length === 1 && (
                    <Flex className="gap-5 items-center">
                      <Box className="w-[72px] h-[72px] flex flex-row items-center justify-center">
                        <Box className=" bg-[#FFEFD6] rounded-full overflow-hidden w-[72px] h-[72px] flex items-center justify-center">
                          <img src={iconCheers} className="w-[42px] h-[42px]" />
                        </Box>
                      </Box>

                      <Stack className="gap-[6px]">
                        <Text className="text-base text-[#6D6D6D]">
                          Happy {getOrdinal(Number(first.numberOfYear))} Work Anniversary,{" "}
                          <span className="font-bold">{handleNameSuffixEmployee(first.employeeName)}</span>
                        </Text>

                        <Flex gap={4} className="flex items-center">
                          <IconCalendar color="#6D6D6D" stroke={1.5} size={18} />
                          <Text className="text-[#969696]">
                            {DateTimeUtils.getMonthDayOnly(first.date)}, {currentYear}
                          </Text>
                        </Flex>
                      </Stack>
                    </Flex>
                  )}

                  {/* MULTIPLE */}
                  {group.length > 1 && (
                    <Flex className="gap-5 items-center">
                      <Box className="w-[72px] h-[72px] flex flex-row items-center justify-center">
                        <Box className=" bg-[#FFEFD6] overflow-hidden rounded-full w-[39px] h-[39px] flex items-center justify-center">
                          <img src={iconCheers} className="h-10" />
                        </Box>

                        <Box className="bg-[#FFF5EE] w-[33px] h-[33px] rounded-full flex items-center justify-center -translate-x-1">
                          <Text className="font-semibold text-base text-[#B8860B]">+{group.length - 1}</Text>
                        </Box>
                      </Box>

                      <Stack className="gap-[6px]">
                        <Text className="text-base text-[#6D6D6D] font-semibold">
                          {group.length} people{" "}
                          <span className="font-normal">
                            are celebrating their {getOrdinal(Number(first.numberOfYear))} work anniversary
                          </span>
                        </Text>

                        <Flex gap={4} className="flex items-center">
                          <IconCalendar color="#6D6D6D" stroke={1.5} size={18} />
                          <Text className="text-[#969696]">
                            {DateTimeUtils.getMonthDayOnly(first.date)}, {currentYear}
                          </Text>
                        </Flex>
                      </Stack>
                    </Flex>
                  )}
                  <Divider color="#CCCCCC" className="mt-[20.5px]" />
                </Box>
              );
            }

            if (item.type === EVENT_TYPE.Holiday) {
              const group = item.data as IHolidays;

              return (
                <Box key={index}>
                  <Flex className="gap-5 items-center">
                    <Box className="bg-[#E1FADC] rounded-full overflow-hidden w-[72px] h-[72px] flex items-center justify-center">
                      <img src={iconHoliday} className="w-[42px] h-[42px]" />
                    </Box>
                    <Stack className="gap-[6px]">
                      <Text className="text-[#6D6D6D] text-base font-semibold">{group.name}</Text>
                      <Flex gap={10} wrap={"wrap"}>
                        <Flex gap={4} className="flex items-center">
                          <IconCalendar color="#6D6D6D" stroke={1.5} size={18} />

                          <Text className="text-[#969696]">
                            {MonthDateSameDay(group?.dateRange?.dateFrom, group?.dateRange?.dateTo)}
                          </Text>
                        </Flex>
                        <Flex gap={4} className="flex items-center">
                          <IconCalendarStar color="#6D6D6D" stroke={1.5} size={18} />
                          <Text className="text-[#969696]">{getInitials(group.holidayType.name)}</Text>
                        </Flex>
                        <Flex gap={4} className="flex items-center">
                          <IconMapPin color="#6D6D6D" stroke={1.5} size={18} />
                          <Text className="text-[#969696]">{group.location.name}</Text>
                        </Flex>
                      </Flex>

                      {group.description && (
                        <Text className="text-[#969696] italic text-xs font-normal">{group.description}</Text>
                      )}
                    </Stack>
                  </Flex>

                  <Divider color="#CCCCCC" className="mt-[20.5px]" />
                </Box>
              );
            }
          })}
        </Stack>
      </ScrollArea>
    </Stack>
  );
}
