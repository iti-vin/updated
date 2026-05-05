import { DataTable } from "@shared/components";
import { UserItems, UserResponses } from "../../models/response/users";
import StatusChip from "@shared/ui/display/StatusChip";
import { useUserStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { DataTableSortStatus } from "mantine-datatable";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: UserItems;
}

export interface CustomTable {
  data: UserResponses;
  sortStatus: DataTableSortStatus<UserItems>;
  handleSortChange: (status: DataTableSortStatus<UserItems>) => void;
  isFetching: boolean;
}

export default function CustomTable({ data, sortStatus, handleSortChange, isFetching }: CustomTable) {
  const { setViewItems, setTriggerView, setOpenDialog } = useUserStore();
  return (
    <>
      <DataTable<UserItems>
        idAccessor="id"
        isLoading={isFetching}
        columns={[
          { accessor: "userInformation.code", title: "Employee Code" },
          {
            accessor: "employeeName",
            sortable: true,
            title: "Employee Name",
            render: (row) => row.userInformation.name,
          },
          { accessor: "userInformation.emailAddress", title: "Email Address" },
          { accessor: "username", sortable: true, title: "Username", render: (row) => row.userInformation.username },
          { accessor: "accessRight.userGroup.name", title: "User Group" },
          { accessor: "passwordExpiration", title: "Password Expiration" },
          { accessor: "createdBy", title: "Created By" },
          { accessor: "dateCreated", title: "Date Created" },
          {
            accessor: "lastLogin",
            title: "Last Login",
            render: (row) => `${DateTimeUtils.getIsoDateWord(row.dateLastLogin)}`,
          },
          {
            accessor: "status",
            title: "Status",
            width: "150px",
            render: (row) => {
              return (
                <StatusChip
                  value={
                    DateTimeUtils.getIsoDateWord(row.dateLastLogin) === "Invalid Date"
                      ? "Pending"
                      : row.isActive
                        ? "Active"
                        : "Inactive"
                  }
                />
              );
            },
          },
        ]}
        records={data?.items}
        sortStatus={sortStatus}
        setSortStatus={handleSortChange}
        onRowClick={(data: RowData) => {
          setViewItems(data.record);
          setTriggerView(true);
          setOpenDialog(ModalNames.View);
        }}
      />
    </>
  );
}
