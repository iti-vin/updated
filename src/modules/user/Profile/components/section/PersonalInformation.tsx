import { SimpleGrid } from "@mantine/core";
import { InfoItem } from "../ui/InfoItem";
import data from "shared/assets/data/placeholder.json";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface Props {
  nationality: string;
  citizenship: string;
  dateOfBirth: string;
  placeOfBith: string;
  gender: string;
  bloodType: string;
  civilStatus: string;
  religion: string;
  weight: number;
  height: number;
  mobileNumber: string;
  emailAddress: string;
  onClick: () => void;
}
export function PersonalInformation({ ...props }: Props) {
  const label = data.placeholder;

  return (
    <ProfileSectionContainer label="Personal Information" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={label.nationality.label} value={props.nationality} />
        <InfoItem label={label.citizenship.label} value={props.citizenship} />
        <InfoItem label={label.dateOfBirth.label} value={DateTimeUtils.dateDefaultToWord(props.dateOfBirth)} />
        <InfoItem label={label.placeOfBirth.label} value={props.placeOfBith} />
        <InfoItem label={label.gender.label} value={props.gender} />
        <InfoItem label={label.bloodType.label} value={props.bloodType} />
        <InfoItem label={label.civilStatus.label} value={props.civilStatus} />
        <InfoItem label={label.religion.label} value={props.religion} />
        <InfoItem label={label.weight.label} value={props.weight === 0 ? undefined : props.weight} />
        <InfoItem label={label.height.label} value={props.height === 0 ? undefined : props.height} />
        <InfoItem label={label.mobileNumber.label} value={props.mobileNumber} />
        <InfoItem label={label.emailAddress.label} value={props.emailAddress} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
