/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Container from "@/layout/main/container";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { Header, Filter, Table, Pagination, Modals } from "../components";
import { OffsetItems } from "../models/response";
import { useOffsetStore } from "../store";
import { useOFFAllFiling } from "../api/query";
import { DataTableSortStatus } from "mantine-datatable";
import StatusChip from "@shared/ui/display/StatusChip";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { SingleDataOffset } from "../assets/Values";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { convertNegativeToZero, formatTenths } from "@shared/utils/useNumberUtils";
import { handleNameSuffixEmployee } from "@shared/utils/sharedUtils";

export default function Filings() {
  const PANEL = "FILINGS";
  const {
    setOpenDialog,
    setOpenConfirmation,
    setViewDetailsOpenDialog,
    setLoading,
    setSorting,
    setFormData,
    sorting,
    storedFilters,
    storedPage,
    singleItem,
  } = useOffsetStore();

  const { sortStatus, sortBy, ascDesc } = sorting[PANEL];
  // Function for Sorting Datatable
  const handleSortChange = (status: DataTableSortStatus<OffsetItems>) => {
    setSorting(PANEL, {
      sortBy: status.columnAccessor,
      ascDesc: status.direction === "asc",
      sortStatus: status,
    });
  };

  const formattedFilters: Record<string, any> = {
    ...storedPage,
    PageSize: storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  const { data, isFetching, refetch, executionTime } = useOFFAllFiling({ storedFilters, sortFilter });

  const onRefresh = async () => {
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
    }
  };

  const onHandleSingleApprove = () => {
    const formData = new FormData();
    appendFormData(formData, SingleDataOffset(singleItem));
    setFormData(formData);
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.SingleApprove);
  };

  return (
    <Container>
      <Header panel={PANEL} />
      <Filter panel={PANEL} refreshClick={onRefresh} />

      <Table
        records={data && data.items}
        isLoading={isFetching}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
        columns={[
          { accessor: "documentNo", title: "Document No", render: (row) => row.filing.documentNo, sortable: true },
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
          {
            accessor: "shiftSchedule",
            title: "Schedule",
            render: (row) => row.filing.shiftSchedule.name,
          },
          {
            accessor: "dateFiled",
            title: "Offset Date",
            render: (row) => {
              return DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.dateFiled);
            },
            sortable: true,
          },
          {
            accessor: "offsetHours",
            title: "Offset Hours",
            width: "150px",
            render: (row) => formatTenths(row.filing?.numOfhours),
          },
          {
            accessor: "dateTransaction",
            title: "Transaction Date",
            render: (row) => DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.dateTransaction),
            sortable: true,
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
        panel={PANEL}
      />

      {data && (
        <Pagination
          recordsLength={data.total}
          pageSize={data.items.length}
          time={executionTime}
          currentPage={data.page}
          pageCount={data.pageCount}
          startNumber={convertNegativeToZero(data.items.length >= 1 ? (data.page! - 1) * data.pageSize! + 1 : 0)}
          lastNumber={Math.min(data.page * data.pageSize, data.total)}
        />
      )}

      <Modals panel={PANEL} onHandleSingleApprove={onHandleSingleApprove} />
    </Container>
  );
}
