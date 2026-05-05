import { Stack } from "@mantine/core";
import { HeaderLabelWithButton, DisabledTable } from "../../../ui";

const data = [
  {
    course: "BS in Psychology",
    school: "University of the East",
    address: "Roxas Ave, Diliman, Quezon City",
    attainment: "Master’s Degree",
    attainmentStatus: "Graduate",
    yearFrom: 2020,
    yearTo: 2025,
  },
  {
    course: "BS in Nursing",
    school: "University of the Philippines Diliman",
    address: "Quezon City",
    attainment: "Bachelor’s Degree",
    attainmentStatus: "Graduate",
    yearFrom: 2020,
    yearTo: 2025,
  },
];

export function EducationalAttainment() {
  return (
    <Stack className="w-full h-auto p-4 border-2 rounded-lg">
      <HeaderLabelWithButton label="Educational Attainment" btnLabel="Edit" onClick={() => {}} />
      <DisabledTable
        key={"educational-attainment-table"}
        columns={[
          { key: "course", title: "Course" },
          { key: "school", title: "School", width: "25%" },
          { key: "address", title: "Address", width: "30%" },
          { key: "attainment", title: "Attainment" },
          { key: "attainmentStatus", title: "Attainment Status" },
          { key: "yearFrom", title: "Year From" },
          { key: "yearTo", title: "Year To" },
        ]}
        records={data}
      />
    </Stack>
  );
}
