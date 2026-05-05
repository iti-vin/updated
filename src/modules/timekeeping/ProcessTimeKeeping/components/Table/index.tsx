/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { Panel } from "@shared/assets/types/Global";
import { DataTable } from "@shared/components";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useProcessTkStore } from "../../store";
import { ProcessTkItems } from "../../models/response";

interface TableProps {
  columns: DataTableColumn<ProcessTkItems>[];
  records: ProcessTkItems[] | undefined;
  isLoading?: boolean;
  panel?: Panel;
  sortStatus?: DataTableSortStatus<ProcessTkItems>;
  handleSortChange?: (status: DataTableSortStatus<ProcessTkItems>) => void;
}

interface RowData {
  event: React.MouseEvent;
  index: number;
  record: ProcessTkItems;
}

export default function Table({ columns, records, isLoading, sortStatus, handleSortChange }: TableProps) {
  const { setOpenDialog, setViewItems } = useProcessTkStore();

  return (
    <DataTable<ProcessTkItems>
      key="filingStatus.name"
      idAccessor="id"
      records={records}
      columns={columns}
      sortStatus={sortStatus!}
      setSortStatus={handleSortChange}
      isLoading={isLoading}
      onRowClick={(data: RowData) => {
        setViewItems(data.record);
        setOpenDialog(ModalNames.View);
      }}
    />
  );
}
