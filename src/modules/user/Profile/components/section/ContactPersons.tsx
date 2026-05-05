import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { Table } from "../ui/Table";
import { DataTableColumn } from "mantine-datatable";

interface Props {
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
  rowKey?: string;
}
export function ContactPersons({ onClick, columns, records }: Props) {
  return (
    <ProfileSectionContainer label="Contacts" onClick={onClick}>
      <Table columns={columns} records={records} />
    </ProfileSectionContainer>
  );
}
