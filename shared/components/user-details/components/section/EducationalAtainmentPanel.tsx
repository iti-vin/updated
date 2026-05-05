import ContainerSection from "../../ui/ContainerSection";
import SectionHeader from "../../ui/SectionHeader";
import { Table } from "../../ui/Table";
import UpdateEducational from "../Modal/Educational";

export default function EducationalAttainmentPanel() {
  const records: any[] = [];

  return (
    <>
      <ContainerSection>
        <SectionHeader label="Educational Attainment" onClick={() => {}} />
        <Table
          records={records}
          noRecordsText="No educational attainment available"
          columns={[
            { accessor: "course", title: "Course" },
            { accessor: "school", title: "School" },
            { accessor: "address", title: "Address" },
            { accessor: "attainment", title: "Attainment" },
            { accessor: "attachment", title: "Attachment" },
            { accessor: "attainmentStatus", title: "Attainment Status" },
            { accessor: "yearFrom", title: "Year From" },
            { accessor: "yearTo", title: "Year To" },
          ]}
        />
      </ContainerSection>

      <UpdateEducational />
    </>
  );
}
