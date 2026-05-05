/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */
import { useState } from "react";
import { DataTableSortStatus } from "mantine-datatable";
import StatusChip from "@shared/ui/display/StatusChip";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import Container from "@/layout/main/container";
import Table from "../components/Table";
import Modals from "../components/Modal";
import Header from "../components/Header";
import Pagination from "../components/Pagination";
import Filter from "../components/Filter/Container";
import { useOBForApproval } from "../api/query";
import { useOfficialBusinessStore } from "../store";
import { OfficialBusinessItems } from "../models/response";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { placeholder } from "shared/assets/data/placeholder.json";
import { convertNegativeToZero } from "@shared/utils/useNumberUtils";

export default function Approval() {
  const panel = "APPROVAL";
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
  const { data, isLoading, refetch, executionTime } = useOBForApproval({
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
            accessor: "dateFrom",
            title: placeholder.obPeriod.label,
            sortable: true,
            cellsClassName: "text-nowrap",
            render: (row) => {
              return DateTimeUtils.toDateRangeHalftMonthWord(
                row.filing.dateRange.dateFrom,
                row.filing.dateRange.dateTo
              );
            },
          },
          {
            accessor: "timerange",
            cellsClassName: "text-nowrap",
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
            render: (row) => toTitleCase(row.filing.location?.name),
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
      <Modals panel={panel} onHandleSingleApprove={onHandleApprove} />
    </Container>
  );
}
