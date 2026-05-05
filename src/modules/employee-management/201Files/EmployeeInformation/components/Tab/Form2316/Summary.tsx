import { ScrollArea, Stack } from "@mantine/core";
import { HeaderLabelWithButton, DisabledTable } from "../../../ui";

const records = [
  { field: "Gross Compensation Income from Present Employer", amount: "0.00" },
  { field: "Less: Total Non-Taxable/Exempt Compensation Income from Present Employer", amount: "0.00" },
  { field: "Taxable Compensation Income from Present Employer", amount: "0.00" },
  { field: "Add: Taxable Compensation Income from Present Employer, if applicable", amount: "0.00" },
  { field: "Gross Taxable Income", amount: "0.00" },
  { field: "Tax Due", amount: "0.00" },
  { field: "Amount of Taxes Withheld (Present Employer)", amount: "0.00" },
  { field: "Amount of Taxes Withheld (Present Employer, if applicable)", amount: "-" },
  { field: "Total Amount Taxes Withheld as adjusted", amount: "-" },
  { field: "5% Tax Credit (PERA Act of 2008)", amount: "-" },
  { field: "Total Taxes Withheld", amount: "-" },
  { field: "", amount: "-" },
];

export default function Summary() {
  return (
    <Stack className="w-full h-full p-4 border-2 rounded-lg overflow-hidden">
      <ScrollArea type="never" className="h-full w-full">
        <HeaderLabelWithButton label="Summary" btnLabel="Edit" onClick={() => {}} />

        <DisabledTable
          key={"summary-table"}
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
