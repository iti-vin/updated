import { cn } from "@/lib/utils";
import { DataTable as MantineDataTable, DataTableColumn, DataTableProps } from "mantine-datatable";

interface GenericTableProps<T> {
  columns: DataTableColumn<T>[];
  records: T[] | undefined;
  isLoading?: boolean;
  panel?: string;
  idAccessor: keyof T | ((record: T) => string | number);
  onRowClick?: (record: { event: React.MouseEvent; record: T; index: number }) => void;
  selectable?: boolean;
  selectedRecords?: T[];
  onSelectedRecordsChange?: (records: T[]) => void;

  rootClassName?: string;
  tableClassName?: string;
  headerClassName?: string;

  page?: number;
  onPageChange?: (page: number) => void;
  totalRecords?: number;
  recordsPerPage?: number;
  paginationText?: (params: { from: number; to: number; totalRecords: number }) => React.ReactNode;

  /** ✅ New props for row expansion */
  expandable?: boolean;
  renderExpandedContent?: (record: T) => React.ReactNode;
  expandedRecords?: T[];
  onExpandedRecordsChange?: (records: T[]) => void;
}

export default function ExpandingDataTable<T>({
  columns,
  records = [],
  isLoading = false,
  panel,
  idAccessor,
  onRowClick,
  selectable = false,
  selectedRecords = [],
  onSelectedRecordsChange,
  rootClassName,
  tableClassName,
  headerClassName,
  page,
  onPageChange,
  totalRecords,
  recordsPerPage,
  paginationText,
  rowExpansion,
}: DataTableProps<T> & GenericTableProps<T>) {
  return (
    <MantineDataTable<T>
      classNames={{
        root: cn(rootClassName),
        table: cn(tableClassName),
        header: cn(headerClassName),
      }}
      records={records}
      columns={columns}
      fetching={isLoading}
      idAccessor={idAccessor}
      loaderSize="sm"
      loaderColor="blue"
      highlightOnHover
      rowStyle={() => ({ cursor: onRowClick ? "pointer" : "default" })}
      onRowClick={(data) => onRowClick?.(data)}
      {...(panel !== "REQUEST" && selectable && { selectedRecords, onSelectedRecordsChange })}
      page={page!}
      onPageChange={onPageChange!}
      totalRecords={totalRecords!}
      recordsPerPage={recordsPerPage!}
      paginationText={paginationText!}
      rowExpansion={rowExpansion}
    />
  );
}
