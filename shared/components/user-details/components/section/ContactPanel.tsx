import ContainerSection from "../../ui/ContainerSection";
import SectionHeader from "../../ui/SectionHeader";
import { Table } from "../../ui/Table";
import UpdateContacts from "../Modal/Contacts";

export default function ContactPanel() {
  return (
    <>
      <ContainerSection>
        <SectionHeader label="Contacts" onClick={() => {}} />
        <Table
          records={[]}
          noRecordsText="No contact found."
          columns={[
            { accessor: "Name", title: "Name" },
            { accessor: "Address", title: "Address" },
            { accessor: "Number", title: "Number" },
            { accessor: "Relationship", title: "Relationship" },
          ]}
        />
      </ContainerSection>
      <UpdateContacts />
    </>
  );
}
