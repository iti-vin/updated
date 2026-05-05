import { ScrollArea, Stack } from "@mantine/core";
import { HeaderLabelWithButton, DisabledTable } from "../../../ui";

const records = [
  { field: "Basic Salary", amount: "0.00" },
  { field: "Representation", amount: "0.00" },
  { field: "Transportation", amount: "0.00" },
  { field: "Cost Of Living Allowance (COLA)", amount: "-" },
  { field: "Fixed Housing Allowance", amount: "0.00" },
  { field: "13th Month Pay and Other Benefits (maximum of ₱90,000)", amount: "0.00" },
  { field: "De Minimis Benefits", amount: "0.00" },
  { field: "SSS, GSIS, PHIC & PAG-IBIG Contributions and Union Dues (Employees Share Only)", amount: "-" },
  { field: "Salaries and Other Forms of Compensation", amount: "-" },
  { field: "Total Taxable Compensation Income", amount: "-" },
];

export default function TaxableCompensation() {
  return (
    <Stack className="w-full h-full p-4 border-2 rounded-lg overflow-hidden">
      <ScrollArea type="never" className="h-full w-full">
        <HeaderLabelWithButton label="Taxable Compensation Income Regular" btnLabel="Edit" onClick={() => {}} />
        <DisabledTable
          key={"taxable-compensation-table"}
          columns={[
            { key: "field", title: "Field", width: "70%" },
            { key: "amount", title: "Amount" },
          ]}
          records={records}
        />
      </ScrollArea>
    </Stack>
  );
}
