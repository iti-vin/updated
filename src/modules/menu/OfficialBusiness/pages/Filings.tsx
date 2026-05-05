/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Container from "@/layout/main/container";
import Header from "../components/Header";
import Pagination from "../components/Pagination";
import Table from "../components/Table";
import Filter from "../components/Filter/Container";
import Modals from "../components/Modal";
import { OfficialBusinessItems } from "../models/response";
import { useOfficialBusinessStore } from "../store";
import { useState } from "react";
import { DataTableSortStatus } from "mantine-datatable";
import { useOBAllFilings } from "../api/query";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import StatusChip from "@shared/ui/display/StatusChip";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { placeholder } from "shared/assets/data/placeholder.json";
import { convertNegativeToZero } from "@shared/utils/useNumberUtils";

export default function Filings() {
  const panel = "FILINGS";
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

  const { data, isLoading, refetch, executionTime } = useOBAllFilings({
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

  const onHandleApprove = () => {
    props.setOpenDialog(ModalNames.Empty);
    props.setOpenConfirmation(ModalNames.SingleApprove);
  };

  return (
    <Container>
      <Header panel={panel} />
      <Filter panel={panel} refreshClick={onRefresh} />

      <Table
        isLoading={isLoading}
        records={data && data.items}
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
            accessor: "branchId",
            title: placeholder.branchCode.label,
            render: (row) => {
              const { data: branch } = useBranchByIdQuery(row.branchId);
              return branch?.code;
            },
          },
          { accessor: "code", title: placeholder.employeeCode.label },
          {
            accessor: "name",
            title: placeholder.employeeName.label,
            render: (row) => handleNameSuffixEmployee(row.name),
          },
          {
            accessor: "datefrom",
            sortable: true,
            cellsClassName: "text-nowrap",
            title: placeholder.obPeriod.label,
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
            cellsClassName: "text-nowrap",
            render: (row) => (
              <div>
                {DateTimeUtils.timeSecondsToUnits(row.filing.timeRange.timeIn)}-
                {DateTimeUtils.timeSecondsToUnits(row.filing.timeRange.timeOut)}
              </div>
            ),
          },
          {
            accessor: "filing.location.locationBranch",
            title: placeholder.location.label,
            render: (row) => toTitleCase(row.filing.location?.name),
          },
          {
            accessor: "dateTransaction",
            sortable: true,
            title: placeholder.transactionDate.label,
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
            sortable: true,
            render: (row) => {
              return <StatusChip value={row.filing.filingStatus.name} />;
            },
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

      <Modals panel={panel} onHandleSingleApprove={onHandleApprove} />
    </Container>
  );
}
