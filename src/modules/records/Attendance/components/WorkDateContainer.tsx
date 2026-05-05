import { Box, Flex, ScrollArea, Stack, Text } from "@mantine/core";
import DataField from "./ui/DataField";
import AttendanceTimeline from "./AttendanceTimeline";
import { MouseEvent, ReactNode, useRef, useState } from "react";
import { IWorkDate } from "../models/response/attendance.types";
import { WorkSchedule } from "../constant";

interface IWorkDateContainer {
  workDate: string | undefined;
  leaveType: ReactNode;
  workSchedule: string | undefined;
  status: ReactNode;
  timeIn: string | number;
  timeOut: string | number;
  hoursWorked: string;
  workDateData: IWorkDate | null;
  onClick: () => void;
  sourceSchedule: string;
  showEarlyHours?: boolean;
  showExcessHours?: boolean;
}

export default function WorkDateContainer({
  workDate,
  leaveType,
  workSchedule,
  status,
  timeIn,
  timeOut,
  hoursWorked,
  workDateData,
  sourceSchedule,
  showEarlyHours = false,
  showExcessHours = false,
  onClick,
}: IWorkDateContainer) {
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = () => setIsDragging(false);
  const handlePointerMove = () => setIsDragging(true);
  const handlePointerUp = () => setTimeout(() => setIsDragging(false), 0);

  const handleClick = (onclick: MouseEvent) => {
    if (isDragging) {
      onclick.preventDefault();
      onclick.stopPropagation();
      return;
    }
  };

  const scrollViewportRef = useRef<HTMLDivElement>(null);

  const workScheduleStyle = (() => {
    if (sourceSchedule.toLowerCase().includes(WorkSchedule.ChangeSchedule)) return "text-[var(--change-schedule)]";
    if (sourceSchedule === WorkSchedule.DefaultScheule) return "text-[var(--default-schedule)]";
    if (sourceSchedule.toLowerCase().includes(WorkSchedule.Work)) return "text-[var(--work-schedule)]";
    return "";
  })();

  if (!workDate) return;

  return (
    <Stack onClick={onClick} className="border border-[var(--border-light)] rounded-lg p-4 gap-6 shadow-sm">
      <Flex className="w-full justify-between items-center">
        <Stack className="gap-1">
          <Flex className="gap-4 items-center">
            <Text className="text-[var(--dark-gray)] font-semibold text-[18px]">{workDate}</Text>
            <Box>{leaveType}</Box>
          </Flex>

          <Flex>
            {sourceSchedule && (
              <Text className={`${workScheduleStyle} font-semibold text-sm`}>
                {sourceSchedule}: {workSchedule}
              </Text>
            )}
          </Flex>
        </Stack>
        <Box>{status}</Box>
      </Flex>
      <Flex>
        <DataField label="Time In" value={timeIn} variant="right" />

        <ScrollArea
          className="w-full"
          viewportRef={scrollViewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={handleClick}>
          <AttendanceTimeline
            showExcessHours={showExcessHours}
            showEarlyHours={showEarlyHours}
            workDate={workDateData ?? null}
            scrollContainerRef={scrollViewportRef}
          />
        </ScrollArea>

        <DataField label="Time Out" value={timeOut} variant="left" />
        <DataField label="Hours Worked" value={hoursWorked} variant="leftNoMargin" />
      </Flex>
    </Stack>
  );
}
