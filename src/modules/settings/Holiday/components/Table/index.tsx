import { DataTable } from "@shared/components/table/data-table";
import { HolidayItems } from "../../models/response/holidayModel";
import StatusChip from "@shared/ui/display/StatusChip";
import { useHolidayStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { data } from "../../constant/data/data";
import Pagination from "../../components/Pagination";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: HolidayItems;
}

export default function CustomTable() {
  const { setViewItems, setTriggerView, setOpenDialog } = useHolidayStore();

  return (
    <>
      <DataTable<HolidayItems>
        idAccessor="id"
        columns={[
          { accessor: "code", title: "Holiday Code" },
          { accessor: "name", title: "Holiday Name" },
          {
            accessor: "holidayDate",
            title: "Holiday Date",
            render: (row) => {
              return `${MonthDateSameDay(row.holidayDate.DateFrom, row.holidayDate.DateTo)} `;
            },
          },
          {
            accessor: "type",
            title: "Holiday Type",
          },
          {
            accessor: "location",
            title: "Location",
          },
          { accessor: "repeat", title: "Repeat" },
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
