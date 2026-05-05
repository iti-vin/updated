import { DataTableColumn } from "mantine-datatable";
import { MouseEvent, Key } from "react";
import { LoanFilingItems } from "../../models/response/loanFiling";
import { useLoanLedgerStore } from "../../store";
import { DataTable } from "@shared/components";

interface ILoanLedgerTable {
  columns: DataTableColumn<LoanFilingItems>[];
  records: LoanFilingItems[] | undefined;
  isLoading?: boolean;
  onRowClick?: (data: RowData) => void;
  rowKey?: ((record: LoanFilingItems) => Key) | keyof LoanFilingItems | undefined;
  id?: string | undefined;
}

interface RowData {
  event: MouseEvent;
  index: number;
  record: LoanFilingItems;
}

export default function CustomTable({ columns, records, isLoading }: ILoanLedgerTable) {
  const { setOpenDialog, setViewItems } = useLoanLedgerStore();

  return (
    <DataTable<LoanFilingItems>
      key="filing.id"
      idAccessor="id"
      records={records}
      columns={columns}
      isLoading={isLoading}
      onRowClick={(data) => {
        setViewItems(data.record);
        setOpenDialog("ViewDetails");
      }}
    />
  );
}
