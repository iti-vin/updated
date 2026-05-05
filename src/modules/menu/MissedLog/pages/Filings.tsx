/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableSortStatus } from "mantine-datatable";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import Container from "@/layout/main/container";
import { useMLAllFiling } from "../api/query";
import { useMissedLogStore } from "../store/main";
import { MissedLogItems } from "../models/response";
import { Header, Filter, Table, Modals, Pagination } from "../components";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import StatusChip from "@shared/ui/display/StatusChip";
import { useGlobalStore } from "@shared/store";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { placeholder } from "shared/assets/data/placeholder.json";
import { convertNegativeToZero, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";

export default function Filings() {
  const PANEL = "FILINGS";
  const { restoreCutOff } = useGlobalStore();
  const { sorting, storedPage, storedFilters, setError } = useMissedLogStore();
  const { setSorting, setOpenConfirmation, setOpenDialog, setLoading, setViewDetailsOpenDialog } = useMissedLogStore();

  const { sortStatus, sortBy, ascDesc } = sorting[PANEL];

  const handleSortChange = (status: DataTableSortStatus<MissedLogItems>) => {
    setSorting(PANEL, {
      sortBy: status.columnAccessor,
      ascDesc: status.direction === "asc",
      sortStatus: { columnAccessor: status.columnAccessor, direction: status.direction },
    });
  };
  const formattedFilters: Record<string, any> = {
    ...storedPage,
    PageSize: storedPage.PageSize ?? 15,
    SortBy: sortBy === "" ? null : `${ascDesc ? `+` : "-"}${sortBy}`,
  };
  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));
  const { data, isLoading, refetch, executionTime } = useMLAllFiling({
    searchFilters: storedFilters,
    sortFilters: sortFilter,
  });

  const onHandleApprove = () => {
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.SingleApprove);
    setError("");
  };

  const onRefresh = async () => {
    restoreCutOff();
    setLoading(true);
    try {
      await refetch();
    } finally {
      setLoading(false);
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
            render: (row) => <div>{handleNameSuffixEmployee(row.name)}</div>,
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
                  setViewDetailsOpenDialog(ModalNames.View, { viewItems: row, tab: TabNames.Attachment });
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

      <Modals panel={PANEL} approve={onHandleApprove} />
    </Container>
  );
}
