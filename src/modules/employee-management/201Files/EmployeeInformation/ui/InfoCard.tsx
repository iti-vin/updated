import { Box, Flex, Stack, Text, Tooltip } from "@mantine/core";
import { ReactNode } from "react";
import {
  IconBriefcase,
  IconCalendarCog,
  IconCalendarEvent,
  IconClipboardData,
  IconFingerprint,
  IconSitemap,
} from "@tabler/icons-react";
import ProfileImage from "@public/images/new_logoicon.png";
import { formatNonDefaultDate, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { StatusBadge, StatusType } from "./StatusBadge";

interface Props {
  recordStatus: boolean;
  image: string;
  name: string;
  designation: string;
  employeeStatus: string;
  employeeCode: string;
  accessNo: string;
  position: string;
  department: string;
  dateStarted: string;
  dateRegularization: string;
  dateCreated: string;
  onClick: () => void;
}

interface DataFieldProps {
  icon: ReactNode;
  value: string;
  label: string;
}

function DataField({ ...props }: DataFieldProps) {
  return (
    <Tooltip
      label={props.label}
      withArrow
      arrowOffset={29}
      arrowSize={8}
      position="left"
      color="#fff"
      className="text-[var(--dark-gray)]">
      <Flex className="gap-3 items-center w-full">
        {props.icon}
        <Text children={props.value} className="text-[var(--dark-gray)] text-sm" />
      </Flex>
    </Tooltip>
  );
}

export function InfoCard({ ...props }: Props) {
  return (
    <Stack className="gap-4 border border-[var(--gray-border)] rounded-2xl p-5" onClick={props.onClick}>
      <StatusBadge statusType={StatusType.RecordStatuS} value={props.recordStatus} />
      <Stack className="justify-center gap-2 w-full">
        <Box className="justify-items-center">
          <img src={props?.image || ProfileImage} className="w-[80px] h-[80px] rounded-full overflow-hidden" />
        </Box>
        <Text
          children={handleNameSuffixEmployee(props.name)}
          className="text-center text-[var(--dark-gray)] font-semibold text-base"
        />
        <Text
          children={toTitleCase(props.designation)}
          className="text-center text-[var(--grayish)] font-medium text-sm"
        />

        <Box className="px-20">
          <StatusBadge statusType={StatusType.EmployeeStatus} value={props.employeeStatus} />
        </Box>
      </Stack>
      <Stack className="bg-[var(--light-blue)] rounded-lg border border-[var(--gray-border)] p-4 gap-3">
        <DataField
          label="Employee Code"
          icon={<IconClipboardData color="var(--dark-gray)" />}
          value={props.employeeCode}
        />
        <DataField label="Access No." icon={<IconFingerprint color="var(--dark-gray)" />} value={props.accessNo} />
        <DataField
          label="Position"
          icon={<IconBriefcase color="var(--dark-gray)" />}
          value={toTitleCase(props.position)}
        />
        <DataField
          label="Department"
          icon={<IconSitemap color="var(--dark-gray)" />}
          value={toTitleCase(props.department)}
        />
        <DataField
          label="Date Started"
          icon={<IconCalendarEvent color="var(--dark-gray)" />}
          value={formatNonDefaultDate(props.dateStarted)}
        />
        <DataField
          label="Date Regularization"
          icon={<IconCalendarCog color="var(--dark-gray)" />}
          value={formatNonDefaultDate(props.dateRegularization)}
        />
      </Stack>

      <Flex className="items-center gap-3">
        <Text children="Date Created:" className="text-[var(--dark-gray)] text-sm" />
        <Text
          children={formatNonDefaultDate(props.dateCreated)}
          className="text-[var(--dark-gray)] text-sm font-semibold"
        />
      </Flex>
    </Stack>
  );
}
