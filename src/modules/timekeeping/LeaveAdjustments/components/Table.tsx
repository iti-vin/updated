import { DataTable } from "@shared/components";
import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import React from "react";

interface LeaveAdjustment {
  columns: DataTableColumn<{}>[];
  records: {}[] | undefined;
  isLoading?: boolean;
  sortStatus?: DataTableSortStatus<{}>;
  handleSortChange?: (status: DataTableSortStatus<{}>) => void;
  rowClick?: (data: RowData) => void;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: {};
}

export default function Table({
  columns,
  records,
  isLoading,
  sortStatus,
  handleSortChange,
  rowClick,
}: LeaveAdjustment) {
  return (
    <DataTable<{}>
      key="filing.filingStatus.name"
      idAccessor={"filing.id"}
      records={records}
      columns={columns}
      //   {...(panel !== "REQUEST" && {
      //     selectable: true,
      //     selectedRecords,
      //     onSelectedRecordsChange: setSelectedRecords,
      //   })}
      sortStatus={sortStatus!}
      setSortStatus={handleSortChange}
      isLoading={isLoading}
      onRowClick={(data: RowData) => rowClick! && rowClick(data)}
    />
  );
}
