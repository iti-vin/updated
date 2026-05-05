import { DataTableColumn } from "mantine-datatable";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { Table } from "@/modules/user/Profile/components/ui/Table";
import { Text } from "@mantine/core";
import inputData from "shared/assets/data/placeholder.json";

interface Props {
  hasAccess: boolean;
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
  rowkey?: string;
}

export default function Teams({ ...props }: Props) {
  const field = inputData.placeholder;

  return (
    <ProfileSectionContainer label="Teams" onClick={props.onClick}>
      {!props.hasAccess ? (
        <Text children={field.teamAccess.noAccess} className="text-[var(--dark-gray)]" />
      ) : (
        <Table columns={props.columns} records={props.records} />
      )}
    </ProfileSectionContainer>
  );
}
