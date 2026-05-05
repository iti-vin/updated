import ContainerSection from "../../ui/ContainerSection";
import SectionHeader from "../../ui/SectionHeader";
import { Table } from "../../ui/Table";
import UpdateEmployment from "../Modal/Employment";

export default function EmploymentHistoryPanel() {
  const records: any[] = [];

  return (
    <>
      <ContainerSection>
        <SectionHeader label="Employment History" onClick={() => {}} />
        <Table
          records={records}
          noRecordsText="No employment history available"
          columns={[
            { accessor: "company", title: "Company" },
            { accessor: "employee Status", title: "Employee Status" },
            { accessor: "salary", title: "Salary" },
            { accessor: "position", title: "Position" },
            { accessor: "start Date", title: "Start Date" },
            { accessor: "endDate", title: "End Date" },
            { accessor: "reasonForLiving", title: "Reason For Living" },
          ]}
        />
      </ContainerSection>
      <UpdateEmployment />
    </>
  );
}
