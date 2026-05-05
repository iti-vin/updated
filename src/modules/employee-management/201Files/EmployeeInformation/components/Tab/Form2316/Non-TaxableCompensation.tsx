import { ScrollArea, Stack } from "@mantine/core";
import { DisabledTable, HeaderLabelWithButton } from "../../../ui";

const records = [
  {
    field: "Basic Salary (including the exempt ₱250,000 & below of the Statutory Minimum Wage of the MWE)",
    amount: "0.00",
  },
  { field: "Holiday Pay (MWE)", amount: "0.00" },
  { field: "Overtime Pay (MWE)", amount: "0.00" },
  { field: "Night Differential (MWE)", amount: "-" },
  { field: "Hazard Pay (MWE)", amount: "0.00" },
  { field: "13th Month Pay and other Benefits (maximum of ₱90,000)", amount: "0.00" },
  { field: "De Minimis Benefits", amount: "0.00" },
  { field: "SSS, GSIS, PHIC & PAG-IBIG Contributions and Union Dues (Employees Share Only)", amount: "-" },
  { field: "Salaries and Other Forms of Compensation", amount: "-" },
  { field: "Total Non-Taxable/Exempt Compensation", amount: "-" },
];

export default function NonTaxableCompensation() {
  return (
    <Stack className="w-full h-full p-4 border-2 rounded-lg overflow-hidden">
      <ScrollArea type="never" className="h-full w-full">
        <HeaderLabelWithButton label="Non-Taxable/Exempt Compensation Income" btnLabel="Edit" onClick={() => {}} />
        <DisabledTable
          key={"non-taxable-compensation-table"}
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
