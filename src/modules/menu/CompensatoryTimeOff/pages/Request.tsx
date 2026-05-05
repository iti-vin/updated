/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Container from "@/layout/main/container";
import { useCTOStore } from "../store";
import { Header, Filter, Table, Pagination, Modals } from "../components";
import { CTOItems } from "../models/response";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import StatusChip from "@shared/ui/display/StatusChip";
import { DataTableSortStatus } from "mantine-datatable";
import { useState } from "react";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useCTOMyRequest } from "../api/query";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";

export default function Request() {
  const panel = "REQUEST";
  const { storedPage, storedFilters, setLoading, setViewDetailsOpenDialog } = useCTOStore();

  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<CTOItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<CTOItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };

  const formattedFilters: Record<string, any> = {
    ...storedPage,
    PageSize: storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));
  const { data, isLoading, refetch, time } = useCTOMyRequest({
    searchFilters: storedFilters,
    sortFilters: sortFilter,
  });

  const onRefresh = async () => {
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Header panel={panel} />
      <Filter panel={panel} refreshClick={onRefresh} />

      <Table
        records={data && data.items}
        isLoading={isLoading}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
        columns={[
          { accessor: "documentNo", title: "Document No", sortable: true, render: (row) => row.filing.documentNo },
          {
            accessor: "dateFiled",
            title: "Leave Period",
            render: (row) =>
              DateTimeUtils.toDateRangeHalftMonthWord(row.filing.dateFiled.dateFrom, row.filing.dateFiled.dateTo),
          },
          {
            accessor: "leaveOption",
            title: "Leave Option",
            sortable: true,
            render: (row) => row.filing.leaveOption.name,
          },
          {
            accessor: "dateTransaction",
            title: "Transaction Date",
            sortable: true,
            render: (row) => DateTimeUtils.getIsoDateWithMonthName(row.filing.dateTransaction),
          },
          {
            accessor: "attachment",
            title: "Attachment",
            render: (row) => (
              <AttachmentCellBadge
                value={row.filing.fileAttachment}
                onClick={() => {
                  setViewDetailsOpenDialog(ModalNames.View, {
                    viewItems: row,
                    tab: TabNames.Attachment,
                  });
                }}
              />
            ),
          },
          {
            accessor: "docStatus",
            title: "Status",
            width: "150px",
            sortable: true,
            textAlign: "center",
            render: (row) => <StatusChip value={row.filing.filingStatus.name} />,
          },
        ]}
        panel={panel}
      />

      {data && (
        <Pagination
          recordsLength={data?.total}
          pageSize={data.items.length ?? 0}
          time={time}
          currentPage={data.page}
          pageCount={Math.ceil(data.total / data.pageSize)}
          startNumber={convertNegativeToZero(data.items.length >= 1 ? (data.page! - 1) * data.pageSize! + 1 : 0)}
          lastNumber={Math.min(data.page * data.pageSize, data.total)}
        />
      )}
      <Modals panel={panel} />
    </Container>
  );
}
