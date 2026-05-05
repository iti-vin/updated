/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableColumn } from "mantine-datatable";
import { MouseEvent } from "react";
import { usePayslipStore } from "../../store";
import { Items } from "../../models/payrollReport";
import { DataTable } from "@shared/components";

interface Props {
  columns: DataTableColumn<{}>[];
  records: Items[] | undefined;
  isLoading?: boolean;
  onRowClick?: (data: RowData) => void;
  rowKey?: ((row: any) => string | number | undefined) | undefined;
  id?: string | undefined;
  dialogType: string;
}

interface RowData {
  event: MouseEvent;
  index: number;
  record: Items;
  id: number;
}

export default function CustomTable({ columns, records, isLoading, dialogType }: Props) {
  const { setSelectedId, setOpenDialog } = usePayslipStore();

  return (
    <DataTable<Items>
      records={records}
      columns={columns}
      fetching={isLoading}
      loaderSize="sm"
      loaderColor="blue"
      onRowClick={({ record }) => {
        setSelectedId(record.id);
        setOpenDialog(dialogType);
      }}
    />
  );
}
