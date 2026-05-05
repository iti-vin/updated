import { Flex, Text } from "@mantine/core";
import { IconCircleCheck, IconCircleDashedMinus } from "@tabler/icons-react";
import StatusChip from "@shared/ui/display/StatusChip";

export enum StatusType {
  RecordStatuS = "RecordStatus",
  EmployeeStatus = "EmployeeStatus",
}

interface Props {
  statusType: StatusType;
  value: string | boolean;
}

export function StatusBadge({ ...props }: Props) {
  const isRecordStatus = props.statusType === StatusType.RecordStatuS;
  const isCompleteStatus = props.value === true;
  return (
    <>
      {isRecordStatus ? (
        <Flex className="items-center gap-2">
          {isCompleteStatus ? (
            <IconCircleCheck color="var(--dark-green)" />
          ) : (
            <IconCircleDashedMinus color="var(--red)" />
          )}
          <Text
            children={props.value ? "Completed" : "Incomplete"}
            className="text-[var(--dark-gray)] font-medium text-sm"
          />
        </Flex>
      ) : (
        <StatusChip value={props.value} />
      )}
    </>
  );
}
