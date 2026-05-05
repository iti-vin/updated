import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { Table } from "../ui/Table";
import { DataTableColumn } from "mantine-datatable";

interface Props {
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
  rowKey?: string;
}

export function Dependents({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Dependents" onClick={props.onClick}>
      <Table columns={props.columns} records={props.records} />
    </ProfileSectionContainer>
  );
}
