/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { DataTableSortStatus } from "mantine-datatable";
import Container from "@/layout/main/container";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOvertimeStore } from "../store";
import { useOTForReview } from "../api/query";
import { OvertimeItems } from "../models/response";
import { Header, Filter, Table, Pagination, Modals } from "../components";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import StatusChip from "@shared/ui/display/StatusChip";
import { convertNegativeToZero } from "@shared/utils/useNumberUtils";
import { AttachmentCellBadge } from "@shared/ui/display/AttachmentCellBadge";
import { handleNameSuffixEmployee } from "@shared/utils/sharedUtils";

export default function Reviewal() {
  const panel = "REVIEWAL";
  const { storedFilters, storedPage } = useOvertimeStore();
  const { setLoading, setOpenConfirmation, setOpenDialog, setViewDetailsOpenDialog } = useOvertimeStore();

  // States for Sorting Reviewal List
  const [sortBy, setSortBy] = useState("");
  const [ascDesc, toggleAscDesc] = useState(true);
  const [sortStatus, setSortStatus] = useState<DataTableSortStatus<OvertimeItems>>({
    columnAccessor: sortBy,
    direction: ascDesc ? "asc" : "desc",
  });

  // Function for Sorting Datatable
  const handleSortChange = (status: DataTableSortStatus<OvertimeItems>) => {
    setSortBy(status.columnAccessor);
    toggleAscDesc(!ascDesc);
    setSortStatus(status);
  };

  // Filters for Getting Reviewals List
  const formattedFilters: Record<string, any> = {
    ...storedPage,
    PageSize: storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  // Function for Fetching Datas
  const { data, isFetching, refetch, executionTime } = useOTForReview({
    searchFilters: storedFilters,
    sortFilters: sortFilter,
  });

  // Function for Single Endorse OT
  const onHandleSingleEndorse = () => {
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.SingleEndorse);
  };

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
        isLoading={isFetching}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
        columns={[
          { accessor: "documentNo", title: "Document No", sortable: true, render: (row) => row.filing.documentNo },
          {
            accessor: "branchId",
            title: "Branch Code",
            render: (row) => {
              const { data: branch } = useBranchByIdQuery(row.branchId);
              return branch?.code;
            },
          },
          { accessor: "code", title: "Employee Code" },
          {
            accessor: "name",
            title: "Employee Name",
            render: (row) => <div>{handleNameSuffixEmployee(row.name)}</div>,
          },
          { accessor: "filing.shiftSchedule.name", title: "Schedule" },
          {
            accessor: "dateFiled",
            title: "Overtime Date",
            sortable: true,
            render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.dateFiled),
          },
          {
            accessor: "overtimeHours",
            title: "Overtime Hours",
            width: "180px",
            render: (row) => row.filing.numberOfHours,
          },
          {
            accessor: "dateTransaction",
            title: "Transaction Date",
            sortable: true,
            render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.dateTransaction),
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
            textAlign: "center",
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
          currentPage={data.page}
          pageCount={data.pageCount}
          startNumber={convertNegativeToZero(data.items.length! >= 1 ? (data.page! - 1) * data.pageSize! + 1 : 0)}
          lastNumber={Math.min(data.page * data.pageSize, data.total)}
        />
      )}

      <Modals panel={panel} onHandleSingleEndorse={onHandleSingleEndorse} />
    </Container>
  );
}
