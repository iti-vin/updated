import { ModalProps } from "@shared/assets/types/Modal";
import { Flex, ScrollArea, Skeleton, Stack, Text } from "@mantine/core";
import {
  IconAlarm,
  IconBabyCarriage,
  IconBriefcase,
  IconCake,
  IconCalendarEvent,
  IconCalendarStar,
  IconCalendarTime,
  IconClockPlay,
  IconClockX,
  IconCreditCardOff,
  IconCurrencyDollar,
  IconFaceMask,
  IconGenderMale,
  IconGrave2,
  IconPlaneTilt,
  IconSquareArrowLeft,
  IconSquareArrowRight,
  IconUrgent,
  IconVenus,
  IconWoman,
} from "@tabler/icons-react";
import { useCalendarStore } from "../store/store";
import { Modal } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { usePersonalCalendarByDate } from "../hooks/useFetching";
import { useEffect } from "react";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";

interface ViewInterface extends ModalProps {
  date: string;
}

export default function View({ opened, onClose, date }: ViewInterface) {
  const { setDialog, setSource } = useCalendarStore();

  const { data, isFetching, refetch } = usePersonalCalendarByDate(DateTimeUtils.getIsoDateFull(date));

  const sourceIcon: Record<string, any> = {
    "Vacation Leave": <IconPlaneTilt color="#6D6D6D" />,
    "Official Business": <IconBriefcase color="#6D6D6D" />,
    Overtime: <IconClockPlay color="#6D6D6D" />,
    Offset: <IconAlarm color="#6D6D6D" />,
    "Sick Leave": <IconFaceMask color="#6D6D6D" />,
    "Birthday Leave": <IconCake color="#6D6D6D" />,
    "Leave Without Pay": <IconCreditCardOff color="#6D6D6D" />,
    "Missed Log": <IconClockX color="#6D6D6D" />,
    Holiday: <IconCalendarStar color="#6D6D6D" />,
    "Change of Schedule": <IconCalendarEvent color="#6D6D6D" />,
    "Compensatory Time Off": <IconCalendarTime color="#6D6D6D" />,
    "Single Parent Leave": <IconWoman color="#6D6D6D" />,
    "Emergency Leave": <IconUrgent color="#6D6D6D" />,
    "Paternity Leave": <IconGenderMale color="#6D6D6D" />,
    "Maternity Leave": <IconBabyCarriage color="#6D6D6D" />,
    "Magna Carta": <IconVenus color="#6D6D6D" />,
    "Bereavement Leave": <IconGrave2 color="#6D6D6D" />,
    "SSS Allocation Leave": (
      <p style={{ fontSize: "1.6rem", color: "#559cda", fontWeight: "600", width: "4rem", textAlign: "center" }}>SSS</p>
    ),
    "Service Incentive Leave": <IconCurrencyDollar color="#6D6D6D" />,
  };

  const sourceColors: Record<string, any> = {
    "Vacation Leave": "#6D6D6D",
    "Official Business": "#6D6D6D",
    Overtime: "#6D6D6D",
    Offset: "#6D6D6D",
    "Sick Leave": "#6D6D6D",
    "Birthday Leave": "#6D6D6D",
    "Leave Without Pay": "#6D6D6D",
    "Missed Log": "#6D6D6D",
    Holiday: "#6D6D6D",
    "Change of Schedule": "#6D6D6D",
  };

  useEffect(() => {
    if (opened && date) {
      refetch();
    }
  }, [opened, date, refetch]);

  const viewEvents = data?.filter((event) => dayjs(String(event.start)).isSame(date, "day"));

  const viewFiling = (source: { id: number; name: string }) => {
    setDialog("RequestDetails");
    setSource(source);
  };
  const allowedSources = ["DEFAULT", "Change of Schedule", "Work Schedule"];

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="md"
      header={DateTimeUtils.getIsoDateFullWord(date)}
      isLoading={isFetching}
      onLoading={refetch}>
      <ScrollArea h="100%">
        <Skeleton visible={isFetching} className="w-full h-full text-[#6d6d6d]">
          <Stack className="w-full h-full">
            {/* SCHEDULE */}
            {viewEvents
              ?.filter((entry) => allowedSources.includes(entry.source!))
              .map((entry) => (
                <Stack key={entry.sourceId} className="border border-[#cccccc] w-full rounded-lg py-2">
                  <Text className={cn(`font-semibold text-center text-[#6d6d6d]`)}>
                    {entry.isRestDay
                      ? "Rest Day "
                      : entry.source === "DEFAULT"
                        ? "Default Schedule "
                        : `${entry.source} `}
                    {entry.title}
                  </Text>
                </Stack>
              ))}

            {/* TIME RECORD */}
            {viewEvents
              ?.filter((entry) => entry.source?.includes("ETR"))
              .map((entry) => (
                <Stack
                  key={entry.sourceId}
                  className="flex flex-row justify-between border border-[#cccccc] w-full h-auto rounded-lg py-3 px-4">
                  <Flex className="gap-2">
                    <IconSquareArrowRight color="#ED8028" />
                    <Flex className="flex flex-col gap-1">
                      <Flex className="gap-2">
                        <Text>TIME-IN : </Text>
                        <Text className="font-semibold">
                          {DateTimeUtils.getIsoTimeDefaultWithUnits(String(entry.start))}
                        </Text>
                      </Flex>
                      {/* <Flex className="flex flex-col gap-1">
                        <Text size="10px">12 Catanduanes St. Quezon City Philippines</Text>
                        <Flex className="gap-1">
                          <IconDeviceMobile size={10} color="#ED8028" />
                          <Text size="10px" className="text-[#ED8028]">
                            Via Web Application
                          </Text>
                        </Flex>
                      </Flex> */}
                    </Flex>
                  </Flex>
                  <Flex className="gap-2">
                    <IconSquareArrowLeft color="#559CDA" />
                    <Flex className="flex flex-col gap-1">
                      <Flex className="gap-2">
                        <Text>TIME-OUT : </Text>
                        <Text className="font-semibold">
                          {DateTimeUtils.getIsoTimeDefaultWithUnits(String(entry.end))}
                        </Text>
                      </Flex>
                      {/* <Flex className="flex flex-col gap-1">
                        <Text size="10px">12 Catanduanes St. Quezon City Philippines</Text>
                        <Flex className="gap-1">
                          <IconFingerprint size={10} color="#ED8028" />
                          <Text size="10px" className="text-[#ED8028]">
                            Biometrics
                          </Text>
                        </Flex>
                      </Flex> */}
                    </Flex>
                  </Flex>
                </Stack>
              ))}

            {viewEvents
              ?.filter((entry) => entry.source === "Holiday")
              .map((entry) => {
                return (
                  <Stack
                    key={entry.sourceId}
                    className="flex flex-row justify-between w-full h-auto border border-[#cccccc] rounded-lg py-3 px-4 hover:bg-slate-200 cursor-pointer">
                    <Flex className="w-full items-start gap-2">
                      {sourceIcon[entry.source!]}
                      <Flex className="flex flex-col">
                        <Text className="text-[16px] font-semibold">{entry.source}</Text>
                        <Text className="text-[10px]">{entry.description}</Text>
                      </Flex>
                    </Flex>
                    <Flex className="w-full justify-center">
                      <Flex className="flex flex-col">
                        <Text className="text-[14px]">{entry.title}</Text>
                        <Text className="text-[10px]">{entry.source != "Holiday" && entry.title}</Text>
                      </Flex>
                    </Flex>
                  </Stack>
                );
              })}

            {/* EMPLOYEE FILINGS */}
            {viewEvents
              ?.filter(
                (entry) =>
                  entry.source != "DEFAULT" &&
                  !entry.source?.includes("Machine 1") &&
                  entry.source != "Holiday" &&
                  entry.source != "Work Schedule" &&
                  entry.source != "ETR"
              )
              .map((entry) => {
                const colors = sourceColors[entry.source!];
                return (
                  <Stack
                    key={entry.sourceId}
                    className="flex flex-row justify-between w-full h-auto border border-[#cccccc] rounded-lg py-3 px-4 hover:bg-slate-200 cursor-pointer"
                    onClick={() => viewFiling({ id: entry.sourceId!, name: entry.source! })}>
                    <Flex className="w-full gap-2">
                      {sourceIcon[entry.source!]}
                      <Flex className="flex flex-col">
                        <Text c={colors}>{entry.source}</Text>
                        <Text className="text-[10px]">{entry.documentNo}</Text>
                      </Flex>
                    </Flex>
                    <Flex className="w-full justify-center">
                      <Flex className="flex flex-col">
                        <Text className="text-[10px]">{` `}</Text>
                        <Text className="text-[10px]">{entry.source != "Holiday" && entry.title}</Text>
                      </Flex>
                    </Flex>
                  </Stack>
                );
              })}
          </Stack>
        </Skeleton>
      </ScrollArea>
    </Modal>
  );
}
