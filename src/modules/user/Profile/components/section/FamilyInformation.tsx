import { SimpleGrid } from "@mantine/core";
import { InfoItem } from "../ui/InfoItem";
import data from "shared/assets/data/placeholder.json";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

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

export function FamilyInformation({ ...props }: Props) {
  const label = data.placeholder;

  const gridStyle = "grid-cols-2 md:grid-cols-3 xl:grid-cols-4";

  return (
    <ProfileSectionContainer label="Family Information" onClick={props.onClick}>
      <SimpleGrid className={gridStyle}>
        <InfoItem label={label.spouseName.label} value={toTitleCase(props.spouseName)} />
        <InfoItem label={label.spouseBirthdate.label} value={DateTimeUtils.getIsoDateFullWord(props.spouseBirthdate)} />
        <InfoItem label={label.spouseOccupation.label} value={toTitleCase(props.spouseOccupation)} />
        <InfoItem label={label.spouseEmployer.label} value={toTitleCase(props.spouseEmployer)} />
      </SimpleGrid>
      <SimpleGrid className={gridStyle}>
        <InfoItem label={label.fatherName.label} value={toTitleCase(props.fatherName)} />
        <InfoItem label={label.fatherBirthdate.label} value={DateTimeUtils.getIsoDateFullWord(props.fatherBirthdate)} />
        <InfoItem label={label.fatherOccupation.label} value={toTitleCase(props.fatherOccupation)} />
      </SimpleGrid>
      <SimpleGrid className={gridStyle}>
        <InfoItem label={label.motherName.label} value={toTitleCase(props.motherName)} />
        <InfoItem label={label.motherBirthdate.label} value={DateTimeUtils.getIsoDateFullWord(props.motherBirthdate)} />
        <InfoItem label={label.motherOccupation.label} value={toTitleCase(props.motherOccupation)} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
