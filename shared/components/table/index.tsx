/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTable as MantineDataTable, DataTableColumn, DataTableSortStatus, DataTableProps } from "mantine-datatable";
import "./index.css";
import { cn } from "@/lib/utils";
import icon from "@public/images/new_logoicon.png";
import { Image } from "@mantine/core";
import { IconSortAscending, IconSortDescending, IconTableOff } from "@tabler/icons-react";
import table from "./index.module.css";

interface GenericTableProps<T> {
  columns: DataTableColumn<T>[];
  records: T[] | undefined;
  isLoading?: boolean;
  panel?: string;
  // idAccessor?: keyof T | (string & NonNullable<unknown>) | ((record: T) => React.Key);
  onRowClick?: (record: { event: React.MouseEvent; record: T; index: number }) => void;
  selectable?: boolean;
  selectedRecords?: T[];
  onSelectedRecordsChange?: (records: T[]) => void;
  rootClassName?: string;
  tableClassName?: string;
  headerClassName?: string;
  sortStatus?: DataTableSortStatus<T>;
  setSortStatus?: (status: DataTableSortStatus<T>) => void;
}

export function DataTable<T>({
  // GenericTableProps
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
  sortStatus,
  setSortStatus,

  // DataTableProps
  noRecordsText = "No records to display",
  noRecordsIcon = <IconTableOff />,
  ...props
}: GenericTableProps<T> & DataTableProps<T>) {
  return (
    <MantineDataTable<T>
      classNames={{
        root: cn(rootClassName, "shared-datatable"),
        table: cn(tableClassName),
        header: cn(headerClassName, table.header),
      }}
      records={records}
      columns={columns}
      fetching={isLoading}
      selectionColumnClassName={props.selectionColumnClassName}
      idAccessor={idAccessor}
      key={props.key}
      highlightOnHover={props.highlightOnHover}
      scrollAreaProps={props.scrollAreaProps}
      highlightOnHoverColor={"gray"}
      rowClassName={props.rowClassName}
      rowStyle={() => ({ cursor: onRowClick! ? "pointer" : "default" })}
      onRowClick={(data) => onRowClick?.(data)}
      onRowDoubleClick={props.onRowDoubleClick}
      noRecordsIcon={noRecordsIcon}
      noRecordsText={noRecordsText}
      withTableBorder={props.withTableBorder!}
      sortIcons={{ sorted: <IconSortAscending size={15} />, unsorted: <IconSortDescending size={15} /> }}
      customLoader={
        <div className="flex justify-center p-4 animate-spin [animation-duration:2s]">
          <Image src={icon} alt="Loading..." className="w-[120px] h-[120px]" />
        </div>
      }
      {...(panel !== "REQUEST" &&
        selectable && {
          selectedRecords,
          onSelectedRecordsChange,
        })}
      selectionCheckboxProps={props.selectionCheckboxProps}
      allRecordsSelectionCheckboxProps={props.allRecordsSelectionCheckboxProps}
      isRecordSelectable={props.isRecordSelectable}
      sortStatus={sortStatus!}
      onSortStatusChange={setSortStatus}
      rowExpansion={props.rowExpansion}
      page={props.page!}
      onPageChange={props.onPageChange!}
      totalRecords={props.totalRecords}
      recordsPerPage={props.recordsPerPage!}
      paginationText={props.paginationText!}
    />
  );
}
