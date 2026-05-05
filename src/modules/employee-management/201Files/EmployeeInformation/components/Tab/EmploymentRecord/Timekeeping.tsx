import { Flex, ScrollArea, Text } from "@mantine/core";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { Table } from "@/modules/user/Profile/components/ui/Table";
import { DataTableColumn } from "mantine-datatable";
import inputData from "shared/assets/data/placeholder.json";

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
  gracePeriod: string;
  onClick: () => void;
}

export default function Timekeeping({ ...props }: Props) {
  const field = inputData.placeholder;

  return (
    <ScrollArea type="never" className="h-full w-full">
      <ProfileSectionContainer label="Timekeeping" onClick={props.onClick}>
        <Flex gap={32}>
          <InfoItem label={field.timeOption.label} value={props.timeOption} />
          <InfoItem label={field.gracePeriod.label} value={props.gracePeriod} />
          <InfoItem label={field.minutes.label} value={props.minutes} />
        </Flex>

        <Table columns={props.columns} records={props.records} />
      </ProfileSectionContainer>
    </ScrollArea>
  );
}
