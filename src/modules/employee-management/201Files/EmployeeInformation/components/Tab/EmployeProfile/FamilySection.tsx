import { InfoItem } from "@/modules/user/Profile/components/ui/InfoItem";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { SimpleGrid } from "@mantine/core";
import { formatNonDefaultDate, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";

interface Props {
  spouseName: string;
  spouseBirthdate: string;
  spouseOccupation: string;
  spouseEmployer: string;
  fatherName: string;
  fatherBirthdate: string;
  fatherOccupation: string;
  motherName: string;
  motherBirthdate: string;
  motherOccupation: string;
  onClick: () => void;
}

export default function FamilySection({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Family Information" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={placeholder.spouseName.label} value={handleNameSuffixEmployee(props.spouseName)} />
        <InfoItem label={placeholder.spouseBirthdate.label} value={formatNonDefaultDate(props.spouseBirthdate)} />
        <InfoItem label={placeholder.spouseOccupation.label} value={toTitleCase(props.spouseOccupation)} />
        <InfoItem label={placeholder.spouseEmployer.label} value={toTitleCase(props.spouseEmployer)} />
      </SimpleGrid>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={placeholder.fatherName.label} value={handleNameSuffixEmployee(props.fatherName)} />
        <InfoItem label={placeholder.fatherBirthdate.label} value={formatNonDefaultDate(props.fatherBirthdate)} />
        <InfoItem label={placeholder.fatherOccupation.label} value={toTitleCase(props.fatherOccupation)} />
      </SimpleGrid>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={placeholder.motherName.label} value={handleNameSuffixEmployee(props.motherName)} />
        <InfoItem label={placeholder.motherBirthdate.label} value={formatNonDefaultDate(props.motherBirthdate)} />
        <InfoItem label={placeholder.motherOccupation.label} value={toTitleCase(props.motherOccupation)} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
