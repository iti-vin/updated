import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { Table } from "@/modules/user/Profile/components/ui/Table";
import { DataTableColumn } from "mantine-datatable";

interface Props {
  onClick: () => void;
  columns: DataTableColumn<any>[];
  records: any[];
  rowKey?: string;
}

export default function OtherInformation({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Other Information" onClick={props.onClick}>
      <Table columns={props.columns} records={props.records} />
    </ProfileSectionContainer>
  );
}
