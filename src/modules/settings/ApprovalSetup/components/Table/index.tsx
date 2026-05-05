import { DataTable } from "@shared/components/table/data-table";
import { ApprovalSetupItems } from "../../models/response/approvalSetup";
import StatusChip from "@shared/ui/display/StatusChip";
import { useApprovalSetupStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import data from "public/json/approval-setup.json";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Pagination from "../../components/Pagination";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: ApprovalSetupItems;
}

export default function CustomTable() {
  const { setViewItems, setTriggerView, setOpenDialog } = useApprovalSetupStore();
  return (
    <>
      <DataTable<ApprovalSetupItems>
        idAccessor="id"
        columns={[
          { accessor: "code", title: "Employee Code" },
          {
            accessor: "employeeName",
            title: "Employee Name",
          },
          {
            accessor: "departmentName",
            title: "Department",
          },
          {
            accessor: "designation",
            title: "Designation",
          },
          {
            accessor: "roleType",
            title: "Role Type",
          },
          {
            accessor: "employeeCount",
            title: "Employees",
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
        records={data.items}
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
