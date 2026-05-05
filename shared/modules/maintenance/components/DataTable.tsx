import { DataTable } from "@shared/components";
import { DataTableColumn, DataTableProps } from "mantine-datatable";

export interface MaintenanceDataTable<T> {
  records: T[] | undefined;
  columns: DataTableColumn<T>[];
  selectable?: boolean;
  isLoading?: boolean;
  onRowClick?: (record: { event: React.MouseEvent; record: T; index: number }) => void;
  selectedRecords?: T[];
  onSelectedRecordsChange?: (records: T[]) => void;
}

export function MaintenanceDataTable<T>({
  records,
  columns,
  selectable = false,
  isLoading,
  onRowClick,
  selectedRecords,
  onSelectedRecordsChange,
  height,
  ...props
}: MaintenanceDataTable<T> & DataTableProps<T>) {
  return (
    <DataTable
      selectable={selectable}
      records={records}
      columns={columns}
      fetching={isLoading}
      onRowClick={onRowClick}
      selectedRecords={selectedRecords}
      onSelectedRecordsChange={onSelectedRecordsChange}
      striped={true}
      highlightOnHover={true}
      withTableBorder={true}
      className="select-none"
      classNames={{
        header: "bg-[#EEEEEE] text-[#6d6d6d]",
        table: "border-[1px]",
        root: "border-[2px] rounded-md",
      }}
      {...props}
    />
  );
}
