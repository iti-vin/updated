import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { Table } from "@shared/components/user-details/ui/Table";
import { DataTableColumn } from "mantine-datatable";

interface Props {
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
  rowKey?: string;
  label: string;
}

export function TableSection({ ...props }: Props) {
  return (
    <ProfileSectionContainer label={props.label} onClick={props.onClick}>
      <Table columns={props.columns} records={props.records} />
    </ProfileSectionContainer>
  );
}
