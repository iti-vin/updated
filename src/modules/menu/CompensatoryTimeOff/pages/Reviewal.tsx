/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */

import Container from "@/layout/main/container";
import { useCTOStore } from "../store";
import { Header, Filter, Table, Pagination, Modals } from "../components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { CTOItems } from "../models/response";
import { DataTableSortStatus } from "mantine-datatable";
import { useState } from "react";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useCTOForReviewal } from "../api/query";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ctoRequestValues } from "../models/request";
import { AttachmentCellBadge } from "@shared/components/attachment-cell-badge";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import StatusChip from "@shared/ui/display/StatusChip";
import { convertNegativeToZero, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";

export default function Reviewal() {
  const panel = "REVIEWAL";
  const { storedFilters, storedPage, singleItem, setReason } = useCTOStore();
  const { setLoading, setViewDetailsOpenDialog, setFormData, setOpenDialog, setOpenConfirmation } = useCTOStore();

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
  const { data, isLoading, refetch, time } = useCTOForReviewal({
    searchFilters: storedFilters,
    sortFilters: sortFilter,
  });

  const onHandleEndorse = () => {
    const formData = new FormData();
    appendFormData(formData, ctoRequestValues(singleItem));
    setFormData(formData);
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.SingleEndorse);
    setReason("");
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
        records={data?.items}
        isLoading={isLoading}
        sortStatus={sortStatus}
        handleSortChange={handleSortChange}
        columns={[
          {
            accessor: "documentNo",
            title: "Document No",
            sortable: true,
            render: (row) => row.filing.documentNo,
          },
          {
            accessor: "branchId",
            title: "Branch Code",
            render: (row) => {
              const { data: branch } = useBranchByIdQuery(row.branchId);
              return branch?.code;
            },
          },
          { accessor: "code", title: "Employee Code", sortable: true },
          { accessor: "name", title: "Employee Name", render: (row) => handleNameSuffixEmployee(row.name) },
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
            render: (row) => DateTimeUtils.getIsoDateWord(row.filing.dateTransaction),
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
      <Modals panel={panel} onHandleSingleEndorse={onHandleEndorse} />
    </Container>
  );
}
