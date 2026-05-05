import { Stack } from "@mantine/core";
import { ContactPersons, Dependents, FamilyInformation } from "../section";
import { useProfileStore } from "../../store";
import { useProfileQuery } from "@shared/api/lookups";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export function FamilyTab() {
  const { ...props } = useProfileStore();
  const { data } = useProfileQuery();
  if (!data) return undefined;

  const contactPersons = data.personalInformation.contactPersons;
  const family = data.personalInformation.familyInformation;
  const dependents = data.personalInformation.dependents;

  return (
    <Stack>
      <FamilyInformation
        onClick={() => props.setEditFamilyInfo(true)}
        spouseName={family.spouseName}
        spouseBirthdate={family.spouseBirthDate}
        spouseOccupation={family.spouseOccupation}
        spouseEmployer={family.spouseEmployer}
        fatherName={family.fatherName}
        fatherBirthdate={family.fatherBirthDate}
        fatherOccupation={family.fatherOccupation}
        motherName={family.motherName}
        motherBirthdate={family.motherBirthDate}
        motherOccupation={family.motherOccupation}
      />
      <ContactPersons
        onClick={() => props.setEditContacts(true)}
        records={contactPersons}
        columns={[
          { accessor: "name", title: "Name" },
          { accessor: "address", title: "Address" },
          { accessor: "contactNo", title: "Number" },
          { accessor: "relationship", title: "Relationship" },
        ]}
      />

      <Dependents
        onClick={() => props.setEditDependents(true)}
        records={dependents}
        columns={[
          { accessor: "name", title: "Name" },
          { accessor: "relationship", title: "Relationship" },
          {
            accessor: "birthDate",
            title: "Date of Birth",
            render: (row) => (row.birthDate ? DateTimeUtils.getIsoDateFullWord(row.birthDate) : null),
          },
          { accessor: "gender", title: "Gender" },
          { accessor: "civilStatus", title: "Civil Status" },
          { accessor: "studying", title: "Is Studying", render: (row) => (row.studying ? "Yes" : "No") },
        ]}
      />
    </Stack>
  );
}
