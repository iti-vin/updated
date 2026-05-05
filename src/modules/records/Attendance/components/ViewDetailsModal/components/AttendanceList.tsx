import { Table } from "@shared/components/user-details/ui/Table";
import { useAttendanceStore } from "../../../store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import StatusChip from "@shared/ui/display/StatusChip";
import { isAutoScheduleFiling } from "../../../utils/filingUtils";

export default function AttendanceList() {
  const { selectedWorkDate } = useAttendanceStore();

  const filteredFilings = (selectedWorkDate?.filings ?? []).filter((filing) => !isAutoScheduleFiling(filing.source));

  return (
    <Table
      records={filteredFilings}
      noRecordsText="No current application found."
      columns={[
        { accessor: "documentNo", title: "Document No" },
        { accessor: "source", title: "Type" },
        {
          accessor: "dateTransaction",
          title: "Transaction Date",
          render: (row) => DateTimeUtils.getIsoDateWord(row.dateTransaction),
        },
        {
          accessor: "docStatus",
          title: "Status",
          render: (row) => <StatusChip value={row.filingStatus.name} />,
        },
        { accessor: "remarks", title: "Remarks" },
      ]}
    />
  );
}
