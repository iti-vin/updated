import { Stack } from "@mantine/core";
import { DataTable } from "@shared/components";
import { HeaderLabelWithButton } from "../../../ui";

export default function Leaves() {
  return (
    <Stack className="w-full h-full p-4 border-2 rounded-lg">
      <HeaderLabelWithButton label="Leaves" onClick={() => {}} />
      <DataTable
        records={[]}
        columns={[
          { accessor: "leaveTypeCode", title: "Leave Type Code" },
          { accessor: "leaveTypeName", title: "Leave Type Name" },
          { accessor: "received", title: "Received" },
          { accessor: "charged", title: "Charged" },
          { accessor: "balance", title: "Balance" },
        ]}
      />
    </Stack>
  );
}
