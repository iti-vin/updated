import { DataTable } from "@shared/components";
import { EmploymentRecordEmployeeListItem } from "../models/response/employeeList";
import StatusChip from "@shared/ui/display/StatusChip";
import { formatNonDefaultDate, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { EmployeeCell } from "../ui/EmployeeCell";
import { IconExclamationCircle, IconInfoCircle } from "@tabler/icons-react";
import { useFiles201Store } from "../store";

interface Props {
  isLoading?: boolean;
  records: EmploymentRecordEmployeeListItem[];
}

export function Table({ isLoading, records }: Props) {
  const store = useFiles201Store();

  const handleCardClick = (id: number) => {
    store.setSelectedEmployeeId(id);
    store.setViewRecord(true);
  };

  return (
    <DataTable<EmploymentRecordEmployeeListItem>
      onRowClick={({ record }) => handleCardClick(record.id)}
      isLoading={isLoading}
      records={records}
      columns={[
        {
          accessor: "isComplete",
          title: <IconInfoCircle color="var(--dark-gray)" />,
          render: (row) => (row.isComplete === false ? <IconExclamationCircle color="var(--red)" /> : ""),
        },

        {
          accessor: "name",
          title: "Employee Name",
          render: (row) => <EmployeeCell row={row} />,
        },
        {
          accessor: "code",
          title: "Employee Code",
          render: (row) => row.code,
        },
        {
          accessor: "company.branch.id",
          title: "Branch Code",
          render: (row) => {
            const { data: branch } = useBranchByIdQuery(row.company.branch.id);
            return branch?.code;
          },
        },

        {
          accessor: "company.department.name",
          title: "Department",
          render: (row) => toTitleCase(row.company.department.name),
        },

        {
          accessor: "company.designation.name",
          title: "Designation",
          render: (row) => toTitleCase(row.company.designation.name),
        },
        {
          accessor: "created.dateCreated",
          title: "Date Created",
          render: (row) => formatNonDefaultDate(row.created.dateCreated),
        },
        {
          accessor: "created.name",
          title: "Created By",
          render: (row) => handleNameSuffixEmployee(row.created.name),
        },
        {
          accessor: "employmentStatus.name",
          title: "Status",
          textAlign: "center",
          render: (row) => {
            return <StatusChip value={row.employmentStatus.name} />;
          },
        },
      ]}
    />
  );
}
