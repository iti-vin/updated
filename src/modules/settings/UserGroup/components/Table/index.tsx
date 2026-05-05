import { DataTable } from "@shared/components/table/data-table";
import { UserGroupItems } from "../../models/response/userGroup";
import StatusChip from "@shared/ui/display/StatusChip";
import { useUserGroupStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Pagination from "../../components/Pagination";
import data from "./user-group.json";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: UserGroupItems;
}

export default function CustomTable() {
  const { setViewItems, setTriggerView, setOpenDialog } = useUserGroupStore();
  return (
    <>
      <DataTable<UserGroupItems>
        idAccessor="id"
        columns={[
          { accessor: "userGroupName", title: "User Group Name" },
          {
            accessor: "userCount",
            title: "Users",
          },
          {
            accessor: "referenceGroup",
            title: "Reference Group",
          },
          {
            accessor: "createdBy",
            title: "Created By",
          },
          {
            accessor: "dateCreated",
            title: "Date Created",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.dateCreated)} `;
            },
          },
          {
            accessor: "lastModified",
            title: "Last Modified",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.lastModified)} `;
            },
          },
          {
            accessor: "status",
            title: "Status",
            width: "150px",
            render: (row) => {
              return <StatusChip value={row.status} />;
            },
          },
        ]}
        records={data?.items}
        onRowClick={(data: RowData) => {
          setViewItems(data.record);
          setTriggerView(true);
          setOpenDialog(ModalNames.View);
        }}
      />

      <Pagination
        total={5}
        pageSize={1}
        recordsLength={5}
        currentPage={1}
        time={"0.02"}
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
      />
    </>
  );
}
