import { DataTable } from "@shared/components/table/data-table";
import { ThirteenthMonthtems } from "../../models/response/13thMonth";
import StatusChip from "@shared/ui/display/StatusChip";
import { useThirteenMonthStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import data from "public/json/thirteenth-month.json";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Pagination from "../../components/Pagination";
interface RowData {
  event: React.MouseEvent;
  index: number;
  record: ThirteenthMonthtems;
}

export default function CustomTable() {
  const { setViewItems, setTriggerView, setOpenDialog } = useThirteenMonthStore();
  return (
    <>
      <DataTable<ThirteenthMonthtems>
        idAccessor="id"
        columns={[
          { accessor: "documentNo", title: "Document No" },
          {
            accessor: "transactionDate",
            title: "Transaction Date",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.transactionDate)} `;
            },
          },
          {
            accessor: "coverageDate.DateFrom",
            title: "From",
            render: (row) => {
              return `${DateTimeUtils.getMonthYear(row.coverageDate.DateFrom)} `;
            },
          },
          {
            accessor: "coverageDate.DateTo",
            title: "To",
            render: (row) => {
              return `${DateTimeUtils.getMonthYear(row.coverageDate.DateTo)} `;
            },
          },
          {
            accessor: "datePosted",
            title: "Date Posted",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.datePosted)} `;
            },
          },
          {
            accessor: "releaseDate",
            title: "Release Date",
            render: (row) => {
              return `${DateTimeUtils.getIsoDateWord(row.releaseDate)} `;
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
