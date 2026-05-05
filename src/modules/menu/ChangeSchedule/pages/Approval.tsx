/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Container from "@/layout/main/container";
import { Header, Filter, Table, Pagination, Modals } from "../components";
import { useChangeOfScheduleStore } from "../store";
import { CosItems } from "../models/response";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { handleNameSuffixEmployee } from "../../../../../shared/utils/sharedUtils";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import StatusChip from "@shared/ui/display/StatusChip";
import { DataTableSortStatus } from "mantine-datatable";
import { useCosForApprovalQuery } from "../api/query";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { useGlobalStore } from "@shared/store";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { placeholder } from "shared/assets/data/placeholder.json";
import { getPaginationState } from "@shared/utils/getPaginationState";

export default function Approval() {
  const panel = "APPROVAL";
  const store = useChangeOfScheduleStore();
  const { restoreCutOff } = useGlobalStore();

  const { sortStatus, sortBy, ascDesc } = store.sorting[panel];

  const handleSortChange = (status: DataTableSortStatus<CosItems>) => {
    store.setSorting(panel, {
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

  const { data, isLoading, refetch, executionTime } = useCosForApprovalQuery({
    searchFilters: store.storedFilters,
    sortFilters: sortFilter,
  });

  const onRefresh = async () => {
    restoreCutOff();
    store.setLoading(true);
    try {
      await refetch();
    } finally {
      store.setLoading(false);
    }
  };

  const pagination = getPaginationState<CosItems>(data);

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
            sortable: true,
            render: (row) => {
              const { data: branch } = useBranchByIdQuery(row.branchId);
              return branch?.code;
            },
          },
          {
            accessor: "employeeCode",
            title: placeholder.employeeCode.label,
            sortable: true,
            render: (row) => row.code,
          },
          {
            accessor: "employeeName",
            title: placeholder.employeeName.label,
            render: (row) => <p>{handleNameSuffixEmployee(row.name)}</p>,
          },
          {
            accessor: "dateFrom",
            title: placeholder.cosPeriod.label,
            sortable: true,
            render: (row) => {
              return DateTimeUtils.toDateRangeHalftMonthWord(
                row.filing.dateFiled.dateFrom,
                row.filing.dateFiled.dateTo
              );
            },
          },
          {
            accessor: "filing.requested.name",
            title: placeholder.requestSchedule.label,
          },
          {
            accessor: "dateTransaction",
            title: placeholder.transactionDate.label,
            sortable: true,
            render: (row) => DateTimeUtils.getIsoDateWithMonthName(row.dateTransaction),
          },

          {
            accessor: "fileAttachment",
            textAlign: "center",
            title: placeholder.attachment.label,
            render: (row) => (
              <AttachmentCellBadge
                value={row.filing.fileAttachment}
                onClick={() => {
                  store.setViewDetailsOpenDialog(ModalNames.View, {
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
            textAlign: "center",
            sortable: true,

            render: (row) => {
              return <StatusChip value={row.filing.filingStatus.name} />;
            },
          },
        ]}
        panel={panel}
      />

      <Pagination
        recordsLength={pagination.total}
        pageSize={pagination.itemsLength}
        time={executionTime}
        currentPage={pagination.page}
        pageCount={pagination.pageCount}
        startNumber={pagination.startNumber}
        lastNumber={pagination.lastNumber}
      />

      <Modals panel={panel} />
    </Container>
  );
}
