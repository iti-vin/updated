import { DataTableColumn } from "mantine-datatable";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { Table } from "../ui/Table";

interface Props {
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
  rowKey?: string;
}

export function EducationalAttainment({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Educational Attainment" onClick={props.onClick}>
      <Table columns={props.columns} records={props.records} />
    </ProfileSectionContainer>
  );
}
