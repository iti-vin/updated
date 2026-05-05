import { ModalProps } from "@shared/assets/types/Modal";
import { Flex, ScrollArea, Skeleton, Stack, Text } from "@mantine/core";
import {
  IconAlarm,
  IconBriefcase,
  IconCake,
  IconClockPlay,
  IconClockX,
  IconDeviceMobile,
  IconFaceMask,
  IconFingerprint,
  IconPlaneTilt,
  IconSquareArrowLeft,
  IconSquareArrowRight,
} from "@tabler/icons-react";
import { useCalendarStore } from "../store/store";
import { Modal } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useTeamStore } from "../store/team";
import { useTeamCalendarByDate } from "../hooks/useFetching";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";

interface ViewInterface extends ModalProps {
  date: string;
}

export default function TeamViewDetails({ opened, onClose, date }: ViewInterface) {
  const { teamMemberCalendar } = useTeamStore();
  const {} = useCalendarStore();

  const { data, isFetching, refetch } = useTeamCalendarByDate(teamMemberCalendar.member.id, teamMemberCalendar);

  const sourceIcon: Record<string, any> = {
    "Vacation Leave": <IconPlaneTilt color="#559cda" />,
    "Official Business": <IconBriefcase color="#559cda" />,
    Overtime: <IconClockPlay color="#559cda" />,
    Offset: <IconAlarm color="#559cda" />,
    "Sick Leave": <IconFaceMask color="#559cda" />,
    "Birthday Leave": <IconCake color="#559cda" />,
    "Missed Log": <IconClockX color="#559cda" />,
    "Change of Schedule": <IconClockX color="#559cda" />,
  };
  const viewEvents = data?.filter((event) => dayjs(String(event.start)).isSame(date, "day"));
  console.log(viewEvents);
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="sm"
      header={DateTimeUtils.getIsoDateFullWord(date)}
      isLoading={isFetching}
      onLoading={refetch}>
      <ScrollArea h="100%">
        <Skeleton visible={isFetching} className="w-full h-full">
          <Stack className="w-full h-full">
            {/* SCHEDULE */}
            {viewEvents
              ?.filter((entry) => entry.source === "DEFAULT")
              .map((entry) => (
                <Stack key={entry.sourceId} className="border border-[#cccccc] w-full rounded-lg py-2">
                  <Text className={cn("font-semibold text-center", entry.title != "Rest Day" && "text-green-500")}>
                    {entry.title != "Rest Day" && "Shift Schedule "}
                    {entry.title}
                  </Text>
                </Stack>
              ))}

            {/* TIME RECORD */}
            {viewEvents
              ?.filter((entry) => entry.source === "ETR")
              .map((entry) => (
                <Stack
                  key={entry.sourceId}
                  className="flex flex-row justify-between border border-[#cccccc] w-full h-auto rounded-lg py-3 px-4"
                  onClick={() => {}}>
                  <Flex className="gap-2">
                    <IconSquareArrowRight color="#ED8028" />
                    <Flex className="flex flex-col gap-1">
                      <Flex className="gap-2">
                        <Text>TIME-IN : </Text>
                        <Text className="font-semibold">
                          {DateTimeUtils.getIsoTimeDefaultWithUnits(String(entry.start))}
                        </Text>
                      </Flex>
                      <Flex className="flex flex-col gap-1">
                        <Text size="10px">12 Catanduanes St. Quezon City Philippines</Text>
                        <Flex className="gap-1">
                          <IconDeviceMobile size={10} color="#ED8028" />
                          <Text size="10px" className="text-[#ED8028]">
                            Via Web Application
                          </Text>
                        </Flex>
                      </Flex>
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
                      <Flex className="flex flex-col gap-1">
                        <Text size="10px">12 Catanduanes St. Quezon City Philippines</Text>
                        <Flex className="gap-1">
                          <IconFingerprint size={10} color="#ED8028" />
                          <Text size="10px" className="text-[#ED8028]">
                            Biometrics
                          </Text>
                        </Flex>
                      </Flex>
                    </Flex>
                  </Flex>
                </Stack>
              ))}

            {/* EMPLOYEE FILINGS */}
            {viewEvents
              ?.filter((entry) => entry.source != "DEFAULT" && entry.source != "ETR")
              .map((entry) => (
                <Stack
                  key={entry.sourceId}
                  className="flex flex-row justify-between w-full h-auto border border-[#cccccc] rounded-lg py-3 px-4 hover:bg-slate-200 cursor-pointer hover:scale-105"
                  onClick={() => {}}>
                  <Flex className="w-full gap-2">
                    {sourceIcon[entry.source!]}
                    <Flex className="flex flex-col">
                      <div>{entry.source}</div>
                      <Text className="text-[10px]">{entry.documentNo}</Text>
                    </Flex>
                  </Flex>
                  <Flex className="w-full justify-center">
                    <Flex className="flex flex-col">
                      <Text className="text-[10px]">{DateTimeUtils.getIsoDateFullWord(String(entry.start))}</Text>
                      <Text className="text-[10px]">{entry.title}</Text>
                    </Flex>
                  </Flex>
                </Stack>
              ))}
          </Stack>
        </Skeleton>
      </ScrollArea>
    </Modal>
  );
}
