import { DataTableColumn } from "mantine-datatable";
import { Items } from "../../models/response/incomeDeduction";

export const dataTable: DataTableColumn<Items>[] = [
  { accessor: "documentNo", title: "Document No." },
  { accessor: "transactionDate", title: "Transaction Date" },
  { accessor: "incomeDeductionName", title: "Income and Deduction Name" },
  { accessor: "cutoffPeriod", title: "Cutoff Period" },
  { accessor: "payDate", title: "Pay Date" },
  {
    accessor: "status",
    title: "Status",
  },
];
