import { DataTableColumn } from "mantine-datatable";
import { LoanFilingItems } from "../../models/response/loanFiling";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { statusColors } from "@shared/assets/types/Global";

export const headerTable: DataTableColumn<LoanFilingItems>[] = [
  {
    accessor: "documentNo",
    title: "Document No.",
    render: (row) => row.filing.documentNo,
  },
  {
    accessor: "transactionDate",
    title: "Transaction Date",
    render: (row) => DateTimeUtils.getIsoDateWord(row.filing.dateTransaction),
  },
  {
    accessor: "loanClassification",
    title: "Loan Classification",
    render: (row) => toTitleCase(row.filing.loanClassification?.name),
  },
  {
    accessor: "loanSource",
    title: "Loan Source",
    render: (row) => row.filing.loanSource?.name,
  },
  {
    accessor: "loanType",
    title: "Loan Type",
    render: (row) => row.filing.loanType?.name,
  },
  {
    accessor: "balance",
    title: "Balance",
    render: (row) => row.filing.balance,
  },
  {
    accessor: "status",
    title: "Status",
    width: "150px",
    render: (row: any) => {
      const statusInfo = statusColors.find((item) => item.status === row.filing.filingStatus.name) || {
        status: "Unknown",
        color: "gray",
      };
      return (
        <div className="rounded-xl text-center p-1.5" style={{ background: statusInfo.color, color: "white" }}>
          {row.filing.filingStatus.name}
        </div>
      );
    },
  },
];
