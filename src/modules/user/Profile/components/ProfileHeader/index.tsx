import { Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import { ProfileAvatar } from "./components/ProfileAvatar";
import { InfoItem } from "../ui/InfoItem";
import data from "shared/assets/data/placeholder.json";

interface Props {
  avatar: string;
  employeeName: string;
  employeeCode: string;
  designation: string;
  department: string;
  scheduler: string;
  approver: string;
  reviewer: string;
}
export function ProfileHeader({ ...props }: Props) {
  const label = data.placeholder;

  return (
    <Flex gap={40} className="w-full items-center border border-[var(--border-light)] rounded-xl p-6">
      <ProfileAvatar src={props.avatar} />

      <Stack className="flex-1">
        <Text children={props.employeeName} className="text-[var(--dark-gray)] font-semibold text-2xl" />
        <SimpleGrid className="grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          <InfoItem label={label.employeeCode.label} value={props.employeeCode} />
          <InfoItem label={label.designation.label} value={props.designation} />
          <InfoItem label={label.department.label} value={props.department} />
          <InfoItem label={label.scheduler.label} value={props.scheduler} />
          <InfoItem label={label.approver.label} value={props.approver} />
          <InfoItem label={label.reviewer.label} value={props.reviewer} />
        </SimpleGrid>
      </Stack>
    </Flex>
  );
}
