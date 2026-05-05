import { DataTableColumn } from "mantine-datatable";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { Table } from "../ui/Table";

interface Props {
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
}

export function OtherInformation({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Other Information" onClick={props.onClick}>
      <Table columns={props.columns} records={props.records} />
    </ProfileSectionContainer>
  );
}
