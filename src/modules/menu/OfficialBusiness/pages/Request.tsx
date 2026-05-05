/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Container from "@/layout/main/container";
import { Header, Filter, Modals, Pagination, Table } from "../components";
import { OfficialBusinessItems } from "../models/response";
import { useOfficialBusinessStore } from "../store";
import { DataTableSortStatus } from "mantine-datatable";
import StatusChip from "@shared/ui/display/StatusChip";
import { useOBMyRequest } from "../api/query";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import { convertNegativeToZero } from "@shared/utils/useNumberUtils";

export default function Request() {
  const panel = "REQUEST";
  const { ...props } = useOfficialBusinessStore();
  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<OfficialBusinessItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<OfficialBusinessItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };

  const formattedFilters: Record<string, any> = {
    ...props.storedPage,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };

  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));
  const { data, isLoading, refetch, executionTime } = useOBMyRequest({
    searchFilters: props.storedFilters,
    sortFilters: sortFilter,
  });

  const onRefresh = async () => {
    props.setLoading(true);
    try {
      await refetch();
    } finally {
      props.setLoading(false);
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
          {
            accessor: "documentNo",
            title: placeholder.documentNo.label,
            sortable: true,
            render: (row) => row.filing.documentNo,
          },
          {
            accessor: "dateFrom",
            title: placeholder.obPeriod.label,
            sortable: true,
            render: (row) => {
              return DateTimeUtils.toDateRangeHalftMonthWord(
                row.filing.dateRange.dateFrom,
                row.filing.dateRange.dateTo
              );
            },
          },
          {
            accessor: "timerange",
            title: placeholder.obTime.label,

            render: (row) => (
              <div>
                {DateTimeUtils.timeSecondsToUnits(row.filing.timeRange.timeIn)}-
                {DateTimeUtils.timeSecondsToUnits(row.filing.timeRange.timeOut)}
              </div>
            ),
          },
          {
            accessor: "location",
            title: placeholder.location.label,
            sortable: true,
            render: (row) => toTitleCase(row.filing.location.name),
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
                  props.setViewDetailsOpenDialog(ModalNames.View, {
                    viewItems: row,
                    tab: TabNames.Attachment,
                  });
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
        panel={panel}
      />

      {data && (
        <Pagination
          recordsLength={data.total}
          pageSize={data.items.length}
          time={executionTime}
          pageCount={data.pageCount}
          startNumber={convertNegativeToZero(data.items.length >= 1 ? (data.page! - 1) * data.pageSize! + 1 : 0)}
          lastNumber={Math.min(data.page * data.pageSize, data.total)}
        />
      )}

      <Modals panel={panel} />
    </Container>
  );
}
