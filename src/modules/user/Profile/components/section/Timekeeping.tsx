import { DataTableColumn } from "mantine-datatable";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { Table } from "../ui/Table";
import { Flex, Text } from "@mantine/core";

interface InfoItemProps {
  label: string;
  value: string | number;
}
function InfoItem({ label, value }: InfoItemProps) {
  return (
    <Flex gap={32}>
      <Text className="text-[var(--grayish)] text-[15px]" children={label} />
      <Text className="text-[var(--dark-gray)] text-[15px] font-semibold" children={value} />
    </Flex>
  );
}

interface Props {
  columns: DataTableColumn<any>[];
  records: any[];
  rowKey?: string;
  timeOption: string;
  minutes: number;
}

export function Timekeeping({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Timekeeping">
      <Flex gap={32}>
        <InfoItem label="Time Option" value={props.timeOption} />
        <InfoItem label="Minutes" value={props.minutes} />
      </Flex>

      <Table columns={props.columns} records={props.records} />
    </ProfileSectionContainer>
  );
}
