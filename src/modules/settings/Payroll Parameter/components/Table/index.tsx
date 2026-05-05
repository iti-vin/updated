import { DataTable } from "@shared/components/table/data-table";
import StatusChip from "@shared/ui/display/StatusChip";
import { usePayrollParameterStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import data from "public/json/payroll-parameter.json";
import Pagination from "../../components/Pagination";
import { PayrollParameterItems } from "../../models/response/payrollParameterModel";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: PayrollParameterItems;
}

export default function CustomTable() {
  const { setViewItems, setTriggerView, setOpenDialog } = usePayrollParameterStore();

  return (
    <>
      <DataTable<PayrollParameterItems>
        idAccessor={() => "1"}
        columns={[
          { accessor: "code", title: "Payroll Parameter Code" },
          { accessor: "name", title: "Payroll Parameter Name" },

          { accessor: "remarks", title: "Remarks" },
          {
            accessor: "dateCreated",
            title: "Date Created",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.dateCreated)} `;
            },
          },
          {
            accessor: "createdBy",
            title: "Created By",
          },
          {
            accessor: "status",
            title: "Status",
            width: "150px",
            render: (row: any) => {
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

      {data && (
        <Pagination
          total={2}
          pageSize={15}
          recordsLength={256}
          currentPage={1}
          time={"(0.3578)"}
          onPageChange={() => {}}
          onPageSizeChange={() => {}}
        />
      )}
    </>
  );
}
