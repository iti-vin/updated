/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableSortStatus } from "mantine-datatable";
import StatusChip from "@shared/ui/display/StatusChip";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Container from "@/layout/main/container";
import { useMLMyRequest } from "../api/query";
import { useMissedLogStore } from "../store/main";
import { MissedLogItems } from "../models/response";
import { Header, Filter, Table, Modals, Pagination } from "../components";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { useGlobalStore } from "@shared/store";
import { placeholder } from "shared/assets/data/placeholder.json";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";

export default function Request() {
  const globalStore = useGlobalStore();
  const PANEL = "REQUEST";
  const store = useMissedLogStore();

  const { sortStatus, sortBy, ascDesc } = store.sorting[PANEL];
  const handleSortChange = (status: DataTableSortStatus<MissedLogItems>) => {
    store.setSorting(PANEL, {
      sortBy: status.columnAccessor,
      ascDesc: status.direction === "asc",
      sortStatus: { columnAccessor: status.columnAccessor, direction: status.direction },
    });
  };
  const formattedFilters: Record<string, any> = {
    ...store.storedPage,
    PageSize: store.storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));
  const { data, isLoading, refetch, executionTime } = useMLMyRequest({
    searchFilters: store.storedFilters,
    sortFilters: sortFilter,
  });

  const onRefresh = async () => {
    globalStore.restoreCutOff();
    store.setLoading(true);
    try {
      await refetch();
    } finally {
      store.setLoading(false);
    }
  };

  return (
    <Container>
      <Header panel={PANEL} />
      <Filter panel={PANEL} refreshClick={onRefresh} />
      <Table
        panel={PANEL}
        records={data && data.items}
        isLoading={isLoading}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
        columns={[
          {
            accessor: "documentNo",
            title: placeholder.documentNo.label,
            sortable: true,
            render: (row) => row.filing.documentNo,
          },
          {
            accessor: "dateFiled",

            sortable: true,
            title: placeholder.missedLogDate.label,
            render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.dateFiled!),
          },
          {
            accessor: "logTypeName",
            title: placeholder.logType.label,
            sortable: true,
            render: (row) => row.filing.logType.name,
          },
          {
            accessor: "timeInOut",
            title: placeholder.logTime.label,
            sortable: true,
            render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.filing.timeInOut),
          },
          {
            accessor: "dateTransaction",

            title: placeholder.transactionDate.label,
            sortable: true,
            render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.dateTransaction),
          },

          {
            accessor: "attachment",
            title: placeholder.attachment.label,
            render: (row) => (
              <AttachmentCellBadge
                value={row.filing.fileAttachment}
                onClick={() => {
                  store.setViewDetailsOpenDialog(ModalNames.View, { viewItems: row, tab: TabNames.Attachment });
                }}
              />
            ),
          },
          {
            accessor: "docStatus",
            title: placeholder.status.label,

            width: "150px",
            render: (row) => {
              return <StatusChip value={row.filing.filingStatus.name} />;
            },
            sortable: true,
          },
        ]}
      />

      {data && (
        <Pagination
          recordsLength={data?.total}
          pageSize={data.items.length ?? 0}
          time={executionTime}
          currentPage={data.page}
          pageCount={Math.ceil(data.total / data.pageSize)}
          startNumber={convertNegativeToZero(data.items.length >= 1 ? (data.page! - 1) * data.pageSize! + 1 : 0)}
          lastNumber={Math.min(data.page * data.pageSize, data.total)}
        />
      )}
      <Modals panel={PANEL} />
    </Container>
  );
}
