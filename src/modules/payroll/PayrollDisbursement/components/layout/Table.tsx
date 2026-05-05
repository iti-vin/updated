/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DataTableColumn, DataTableSortStatus } from "mantine-datatable";
import { DataTable } from "@shared/components";
import { PayrollDisbursementItems } from "../../models/response/type";
import { usePayrollDisbursementStore } from "../../store";
import { PanelNavList } from "../../constant";

interface TableProps {
  columns: DataTableColumn<PayrollDisbursementItems>[];
  records: PayrollDisbursementItems[] | undefined;
  isLoading?: boolean;
  panel: PanelNavList;
  sortStatus?: DataTableSortStatus<PayrollDisbursementItems>;
  handleSortChange?: (status: DataTableSortStatus<PayrollDisbursementItems>) => void;
}

export default function Table({ columns, records, panel }: TableProps) {
  const { setOpenDialog, selectedRecords, setSelectedRecords } = usePayrollDisbursementStore();

  const isSelectable = panel === PanelNavList.PendingRelease || panel === PanelNavList.OnHold;
  return (
    <DataTable<PayrollDisbursementItems>
      records={records}
      columns={columns}
      onRowClick={() => setOpenDialog("true")}
      {...(isSelectable && {
        selectable: true,
        selectedRecords,
        onSelectedRecordsChange: setSelectedRecords,
      })}
    />
  );
}
