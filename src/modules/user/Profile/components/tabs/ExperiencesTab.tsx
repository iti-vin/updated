import { Stack } from "@mantine/core";
import { EducationalAttainment, EmploymentHistory } from "../section";
import { useProfileStore } from "../../store";
import { useProfileQuery } from "@shared/api/lookups";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export function ExperiencesTab() {
  const { ...props } = useProfileStore();

  const { data } = useProfileQuery();

  if (!data) return undefined;

  const educational = data.personalInformation.educationalAttainments;
  const employmentHistory = data.personalInformation.employmentHistory;

  return (
    <Stack>
      <EducationalAttainment
        onClick={() => props.setEditEducationalAttainment(true)}
        records={educational}
        columns={[
          { accessor: "course", title: "Course" },
          { accessor: "school", title: "School" },
          { accessor: "address", title: "Address" },
          { accessor: "attainment", title: "Attainment" },
          { accessor: "attainmentStatus", title: "Attainment Status" },
          { accessor: "yearFrom", title: "Year From" },
          { accessor: "yearTo", title: "Year To" },
        ]}
      />

      <EmploymentHistory
        onClick={() => props.setEditEmploymentHistory(true)}
        records={employmentHistory}
        columns={[
          { accessor: "company", title: "Company" },
          { accessor: "employeeStatus", title: "Employee Status" },
          { accessor: "salary", title: "Salary" },
          { accessor: "position", title: "Position" },
          {
            accessor: "startDate",
            title: "Start Date",
            render: (row) => (row.startDate ? DateTimeUtils.getIsoDateFullWord(row.startDate) : null),
          },
          {
            accessor: "endDate",
            title: "End Date",
            render: (row) => (row.endDate ? DateTimeUtils.getIsoDateFullWord(row.endDate) : null),
          },
          { accessor: "reason", title: "Reason for Living" },
        ]}
      />
    </Stack>
  );
}
