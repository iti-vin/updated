import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Container from "@/layout/main/container";
import useLeaveStore from "../store/LeaveStore";
import { useLVForReview } from "../hooks/useFilings";
import { Filter, Header, Modals, Pagination, Table } from "../components";
import { LeaveItems } from "../models/response";
import { useState } from "react";
import { DataTableSortStatus } from "mantine-datatable";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { convertNegativeToZero, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import StatusChip from "@shared/ui/display/StatusChip";

export default function Reviewal() {
  const panel = "REVIEWAL";
  const { ...props } = useLeaveStore();

  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<LeaveItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  const handleSortChange = (status: DataTableSortStatus<LeaveItems>) => {
    setSortStatus(status);
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
  };

  const formattedFilters: Record<string, any> = {
    ...props.storedPage,
    PageSize: props.storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));
  const { data, isLoading, refetch, executionTime } = useLVForReview({
    searchFilters: props.storedFilters,
    sortFilters: sortFilter,
  });

  const onHandleEndorse = () => {
    props.setOpenDialog(ModalNames.Empty);
    props.setOpenConfirmation(ModalNames.SingleEndorse);
  };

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
        panel={panel}
        records={data && data.items}
        isLoading={isLoading}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
        columns={[
          { accessor: "documentNo", title: "Document No.", sortable: true, render: (row) => row.filing.documentNo },
          {
            accessor: "branchId",
            title: "Branch Code",
            render: (row) => {
              const { data: branch } = useBranchByIdQuery(row.branchId);
              return branch?.code;
            },
          },
          { accessor: "code", title: "Employee Code" },
          { accessor: "name", title: "Employee Name", render: (row) => handleNameSuffixEmployee(row.name) },
          {
            accessor: "leaveParameter",
            title: "Leave Type",
            sortable: true,
            render: (row) => toTitleCase(row.filing.leaveParameter.name),
          },
          {
            accessor: "dateFrom",
            title: "Leave Period",
            sortable: true,
            render: (row) => {
              return DateTimeUtils.toDateRangeHalftMonthWord(
                row.filing.dateFiled.dateFrom,
                row.filing.dateFiled.dateTo
              );
            },
          },
          {
            accessor: "dateTransaction",
            title: "Transaction Date",
            sortable: true,
            render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.dateTransaction),
          },
          {
            accessor: "attachment",
            title: "Attachment",
            render: (row) => (
              <AttachmentCellBadge
                value={row.filing.fileAttachment}
                onClick={() => {
                  props.setViewDetailsOpenDialog(ModalNames.View, { viewItems: row, tab: TabNames.Attachment });
                }}
              />
            ),
          },
          {
            accessor: "docStatus",
            title: "Status",
            textAlign: "center",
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

      <Modals panel={panel} endorse={onHandleEndorse} />
    </Container>
  );
}
