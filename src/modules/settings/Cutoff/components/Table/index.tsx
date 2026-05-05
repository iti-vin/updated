import { DataTable } from "@shared/components/table/data-table";
import { CutOffItems } from "../../models/response/cutoffModel";
import StatusChip from "@shared/ui/display/StatusChip";
import { useCutoffStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { data } from "../../constant/data/data";
import Pagination from "../../components/Pagination";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: CutOffItems;
}

export default function CustomTable() {
  const { setViewItems, setTriggerView, setOpenDialog } = useCutoffStore();
  return (
    <>
      <DataTable<CutOffItems>
        idAccessor="id"
        columns={[
          { accessor: "code", title: "Cutoff Period Code" },
          { accessor: "name", title: "Cutoff Period Name" },
          {
            accessor: "coverageDate",
            title: "Coverage Dates",
            render: (row) => {
              return `${AbbreviatedMonthDateRange(row.coverageDate.DateFrom, row.coverageDate.DateTo)} `;
            },
          },
          { accessor: "period", title: "Period" },
          { accessor: "payrollGroup", title: "Payroll Group" },
          {
            accessor: "payDate",
            title: "Pay Date",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.payDate)} `;
            },
          },
          {
            accessor: "dateCreated",
            title: "Date Created",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.dateCreated)} `;
            },
          },
          { accessor: "createdBy", title: "Created By" },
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

      {data && (
        <Pagination
          total={Math.ceil(data.total / data.pageSize)}
          pageSize={data.pageSize}
          recordsLength={data.total}
          currentPage={data.page}
          time={"0.02"}
          onPageChange={() => {}}
          onPageSizeChange={() => {}}
        />
      )}
    </>
  );
}
