import { Stack } from "@mantine/core";
import { HeaderLabelWithButton, DisabledTable } from "../../../ui";

const data = [
  {
    company: "ITI",
    employeeStatus: "Resigned",
    salary: "45,000.00",
    position: "UI/UX Designer",
    startDate: "May 13, 2025",
    endDate: "May 13, 2027",
    reasonForLeaving: "Growth",
  },
  {
    company: "ITI",
    employeeStatus: "Resigned",
    salary: "35,000.00",
    position: "UI/UX Designer",
    startDate: "June 12, 2024",
    endDate: "June 12, 2025",
    reasonForLeaving: "Growth",
  },
  {
    company: "ITI",
    employeeStatus: "Resigned",
    salary: "30,000.00",
    position: "UI/UX Designer",
    startDate: "July 1, 2022",
    endDate: "Dec 9, 2023",
    reasonForLeaving: "Growth",
  },
  {
    company: "ITI",
    employeeStatus: "Resigned",
    salary: "20,000.00",
    position: "UI/UX Designer",
    startDate: "May 10, 2020",
    endDate: "June 10, 2022",
    reasonForLeaving: "Growth",
  },
];

export function EmploymentHistory() {
  return (
    <Stack className="w-full h-auto p-4 border-2 rounded-lg">
      <HeaderLabelWithButton label="Employment History" btnLabel="Edit" onClick={() => {}} />
      <DisabledTable
        key={"employment-history-table"}
        columns={[
          { key: "company", title: "Company" },
          { key: "employeeStatus", title: "Employee Status", width: "15%" },
          { key: "salary", title: "Salary", width: "15%" },
          { key: "position", title: "Position", width: "15%" },
          { key: "startDate", title: "Start Date" },
          { key: "endDate", title: "End Date" },
          { key: "reasonForLeaving", title: "Reason for Leaving" },
        ]}
        records={data}
      />
    </Stack>
  );
}
