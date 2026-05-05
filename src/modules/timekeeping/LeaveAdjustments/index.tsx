import { Stack } from "@mantine/core";
import { LeaveAdjustmentProvider } from "./context";
import Header from "@/layout/main/container/header";
import Filter from "./components/ContainerFilter";
import Table from "./components/Table";
import Pagination from "./components/Pagination";
import StatusChip from "@shared/ui/display/StatusChip";

import LA from "public/json/leave-adjustment.json";
import NewRecord from "./components/NewRecord";
import { useState } from "react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import ViewRecord from "./components/ViewRecord";

const LeaveAdjustmentsContent = () => {
  const [openNewRecord, setOpenNewRecord] = useState(false);
  const [openViewRecord, setOpenViewRecord] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  return (
    <Stack className="h-full  p-6">
      <Stack className="h-full bg-white p-8 rounded-lg select-none overflow-hidden">
        <title>Leave Adjustment</title>
        <Header title="Leave Adjustment" normalBtn={{ label: "New Record", onClick: () => setOpenNewRecord(true) }} />
        <Filter />
        <Table
          records={LA.items!}
          rowClick={({ record }) => {
            setSelectedRow(record);
            setOpenViewRecord(true);
          }}
          columns={[
            { accessor: "documentNo", title: "Document No", sortable: true, render: (row: any) => row.documentNo },
            {
              accessor: "dateTransaction",
              title: "Transaction Date",
              sortable: true,
              render: (row: any) => DateTimeUtils.getIsoDateWord(row.dateTransaction),
            },
            { accessor: "referenceNo", title: "Reference", sortable: true, render: (row: any) => row.referenceNo },
            { accessor: "remarks", title: "Remarks", render: (row: any) => row.remarks },
            {
              accessor: "docStatus",
              title: "Status",
              textAlign: "center",
              width: "150px",
              render: (row: any) => {
                return <StatusChip value={row.docStatus} />;
              },
              sortable: true,
            },
          ]}
        />
        <Pagination total={40} pageSize={15} recordsLength={256} currentPage={1} time={"(0.3578)"} />
      </Stack>
      <NewRecord opened={openNewRecord} onClose={() => setOpenNewRecord(false)} />
      {selectedRow && (
        <ViewRecord opened={openViewRecord} onClose={() => setOpenViewRecord(false)} status={selectedRow.docStatus} />
      )}
    </Stack>
  );
};

export default function LeaveAdjustment() {
  return (
    <LeaveAdjustmentProvider>
      <LeaveAdjustmentsContent />
    </LeaveAdjustmentProvider>
  );
}
