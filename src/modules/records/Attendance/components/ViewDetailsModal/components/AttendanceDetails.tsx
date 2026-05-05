import { Flex, Stack, Text } from "@mantine/core";
import { TextInput } from "@shared/components";
import { useAttendanceFields } from "../../../hooks/useAttendanceField";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { useAttendanceStore } from "../../../store";
import { dayType, parseDayTypes } from "../../../constant";
import { IconInfoCircle } from "@tabler/icons-react";

export default function AttendanceDetails() {
  const { selectedWorkDate } = useAttendanceStore();
  const {
    schedStart,
    schedEnd,
    actualTimeInStandard,
    actualTimeOutStandard,
    ndHours,
    otHours,
    ndotHours,
    undertime,
    tardy,
    absence,
    regularWorkedHours,
    totalWorkedHours,
  } = useAttendanceFields();

  const rawDayType = selectedWorkDate?.workHour.dayType.type;
  const parsedTypes = parseDayTypes(rawDayType);

  const displayDayType = parsedTypes.includes(dayType.restDay) ? dayType.restDay : rawDayType;

  const isHoliday =
    !parsedTypes.includes(dayType.restDay) &&
    (parsedTypes.includes(dayType.legalHoliday) || parsedTypes.includes(dayType.specialHoliday));

  return (
    <Stack className="gap-4">
      <Stack gap={9}>
        <TextField type={InputFieldType.StatusField} label="Day Type" value={displayDayType} />
        {isHoliday && (
          <Flex className="gap-2 items-center">
            <IconInfoCircle size={14} color="var(--light-text)" />
            <Text
              className="text-[var(--light-text)] font-medium text-sm"
              children="On holidays, no hours worked are recorded if absent, but employees are still paid if present the day before."
            />
          </Flex>
        )}
      </Stack>
      <Flex className="gap-4">
        <TextInput label="Schedule In" value={schedStart} readOnly isDisabled className="w-full" />
        <TextInput label="Schedule Out" value={schedEnd} readOnly isDisabled className="w-full" />
      </Flex>
      <Flex className="gap-4">
        <TextInput label="Actual Time In" value={actualTimeInStandard} readOnly isDisabled className="w-full" />
        <TextInput label="Actual Time Out" value={actualTimeOutStandard} readOnly isDisabled className="w-full" />
      </Flex>
      <Flex className="gap-4">
        <TextInput label="Hours Worked" value={totalWorkedHours} readOnly isDisabled className="w-full" />
        <TextInput label="Regular Hours" value={regularWorkedHours} readOnly isDisabled className="w-full" />
      </Flex>
      <Flex className="gap-4">
        <TextInput label="ND Hours" value={ndHours} readOnly isDisabled className="w-full" />
        <TextInput label="OT Hours" value={otHours} readOnly isDisabled className="w-full" />
        <TextInput label="NDOT Hours" value={ndotHours} readOnly isDisabled className="w-full" />
        <TextInput label="Undertime (Mins)" value={undertime} readOnly isDisabled className="w-full" />
      </Flex>
      <Flex className="gap-4">
        <TextInput label="Tardy (Mins)" value={tardy} readOnly isDisabled className="w-full" />
        <TextInput label="Days Absent" value={absence} readOnly isDisabled className="w-full" />
      </Flex>
    </Stack>
  );
}
