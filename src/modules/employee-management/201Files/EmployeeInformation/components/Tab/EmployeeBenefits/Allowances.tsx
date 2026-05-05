import { Stack } from "@mantine/core";
import { DataTable } from "@shared/components";

import { HeaderLabelWithButton } from "../../../ui";

export default function Allowances() {
  return (
    <Stack className="w-full h-full p-4 border-2 rounded-lg">
      <HeaderLabelWithButton label="Allowances" onClick={() => {}} />
      <DataTable
        records={[]}
        columns={[
          { accessor: "allowanceCode", title: "Allowance Code" },
          { accessor: "allowanceName", title: "Allowance Name" },
          { accessor: "amount", title: "Amount" },
          { accessor: "absent", title: "ABS" },
          { accessor: "undertime", title: "UDT" },
          { accessor: "tardy", title: "TRDY" },
          { accessor: "p1", title: "P1" },
          { accessor: "p2", title: "P2" },
          { accessor: "minHalf", title: "Min. Half" },
          { accessor: "minWhole", title: "Min. Whole" },
          { accessor: "description", title: "Description" },
        ]}
      />
    </Stack>
  );
}
