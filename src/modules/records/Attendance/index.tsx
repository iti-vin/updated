import { Flex, Group, ScrollArea, SimpleGrid, Stack, Text } from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";
import TimeKeepingCard from "./components/ui/TimeKeepingCard";
import WorkDateContainer from "./components/WorkDateContainer";
import Badge from "./components/ui/Badge";
import { useAttendanceQuery } from "./hooks/useAttendancQuery";
import { useAttendanceRecords } from "./hooks/useAttendanceRecords";
import { useAttendanceStore } from "./store";
import { badgeType, dayType, getDayTypeConfig, MODAL_TYPE, parseDayTypes, WorkSchedule } from "./constant";
import DateRangeControl from "./components/ui/DateRangeControl";
import { queryClient } from "@/services/client";
import ViewDetailsModal from "./components/ViewDetailsModal";
import { useEffect, useState } from "react";
import Loading from "@shared/ui/display/LoadingOverlay";
import { useCurrentCutoff } from "@shared/api/lookups";
import { isAutoScheduleFiling } from "./utils/filingUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";

export default function Attendance() {
  const { data: currentCutOff } = useCurrentCutoff();

  const { dateRange, setDateRange, setOpenDialog, setSelectedWorkDate } = useAttendanceStore();

  const cutOffRange = currentCutOff?.dateRange;

  const dateFrom = cutOffRange?.dateFrom;

  const dateTo = cutOffRange?.dateTo;

  useEffect(() => {
    if (dateFrom && dateTo) {
      setDateRange({
        dateFrom: dateFrom,
        dateTo: dateTo,
      });
    }
  }, [currentCutOff]);

  const {
    data: attendance,
    isFetching,
    refetch,
  } = useAttendanceQuery(
    currentCutOff?.id ?? 0,
    dateRange.dateFrom,
    dateRange.dateTo,
    currentCutOff?.datePayoutSchedule ?? ""
  );

  const [spin, setSpin] = useState(0);

  const { workDateRecords } = useAttendanceRecords({ workDate: attendance?.workDate ?? [] });

  const handleRefresh = async () => {
    setSpin((d) => d - 360);
    await queryClient.invalidateQueries({ queryKey: ["attendance"] });
  };

  dayjs.extend(isSameOrBefore);

  const filteredRecords = workDateRecords.filter((item) => dayjs(item.workDate).isSameOrBefore(dayjs(), "day"));

  const isCurrentCutOff =
    dayjs(dateRange.dateFrom).isSame(dateFrom, "day") && dayjs(dateRange.dateTo).isSame(dateTo, "day");

  return (
    <Stack className="h-full p-4 overflow-hidden">
      <title>Attendance</title>
      <Stack className="bg-white mb-4 w-full h-full p-8 rounded-lg select-none">
        <Text className="text-xl font-semibold text-[#6d6d6d]" fz={22}>
          Attendance
        </Text>

        <Flex className="w-full justify-end  items-end flex-col-reverse gap-2 md:flex-row max-h-12">
          <DateRangeControl
            frequency={currentCutOff?.paymentFrequency.name ?? ""}
            value={dateRange}
            onChange={(range) => setDateRange(range)}
            isDisabledNext={isCurrentCutOff}
          />

          <Flex
            className="w-[110px] h-full items-center gap-2 border border-[var(--gray)] px-4 py-[13.5px] rounded-lg hover:cursor-pointer"
            onClick={handleRefresh}>
            <IconRefresh
              color="var(--dark-gray)"
              style={{
                transform: `rotate(${spin}deg)`,
                transition: "transform 1.3s ease",
              }}
            />
            <Text children="Refresh" className="text-[var(--dark-gray)] font-semibold text-sm" />
          </Flex>
        </Flex>

        <SimpleGrid className="grid-cols-1 md:grid-cols-2 2xl:grid-cols-4">
          <TimeKeepingCard label="Days Late" value={attendance?.daysTardy || 0} />
          <TimeKeepingCard label="Days with Excess Hours" value={attendance?.daysWithExcessHours || 0} />
          <TimeKeepingCard label="Days Absent" value={attendance?.daysAbsent || 0} />
          <TimeKeepingCard label="Missing Logs" value={attendance?.daysWithoutOutLogs || 0} />
        </SimpleGrid>

        <ScrollArea className="relative h-full mt-4">
          <Loading visible={isFetching && workDateRecords.length === 0} />
          <Stack gap={12}>
            {!isFetching && filteredRecords.length === 0 ? (
              <WorkDateContainer
                workDate="No cutoff period available"
                leaveType=""
                workSchedule=""
                status=""
                timeIn="-"
                timeOut="-"
                hoursWorked="-"
                workDateData={null}
                onClick={() => {}}
                sourceSchedule=""
              />
            ) : (
              filteredRecords.map((item, index) => {
                const types = parseDayTypes(item.workHour.dayType.type);

                const source = item.filings.find((filings) => filings.source === WorkSchedule.COS)
                  ? WorkSchedule.COSLabel
                  : item.filings.find((filings) => filings.source === WorkSchedule.SA)
                    ? WorkSchedule.WorkSchedule
                    : item.filings.find((filings) => filings.source === WorkSchedule.Default)?.source;

                return (
                  <WorkDateContainer
                    key={index}
                    sourceSchedule={`${toTitleCase(source ?? WorkSchedule.Default)} Schedule`}
                    workDate={item.workDate}
                    leaveType={
                      item.workHour.dayType.type !== dayType.regularDay && (
                        <Group gap={6}>
                          {types.map((type) => {
                            const config = getDayTypeConfig(type);

                            return (
                              <Badge
                                key={type}
                                label={type}
                                type={badgeType.leaveType}
                                bgColor={config?.bgColor}
                                color={config?.textColor}
                              />
                            );
                          })}
                        </Group>
                      )
                    }
                    workSchedule={item.schedule?.name}
                    status={
                      item.filings.some((filing) => !isAutoScheduleFiling(filing.source)) ? (
                        <Badge type={badgeType.status} label={item.status} bgColor={item.statusInfo?.color} />
                      ) : null
                    }
                    timeIn={item.workStart || "-"}
                    timeOut={item.workEnd || "-"}
                    hoursWorked={item.totalWorkedHours || "-"}
                    workDateData={item}
                    onClick={() => {
                      setSelectedWorkDate(item);
                      setOpenDialog(MODAL_TYPE.VIEW_DETAILS);
                    }}
                  />
                );
              })
            )}
          </Stack>
        </ScrollArea>
      </Stack>

      <ViewDetailsModal onLoading={refetch} isLoading={isFetching} />
    </Stack>
  );
}
