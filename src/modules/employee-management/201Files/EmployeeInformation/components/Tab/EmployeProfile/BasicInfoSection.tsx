import { SimpleGrid } from "@mantine/core";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { InfoItem } from "@/modules/user/Profile/components/ui/InfoItem";
import { formatNonDefaultDate, noneZeroValue, toTitleCase } from "@shared/utils/sharedUtils";

interface Props {
  gender: string;
  dateBirth: string;
  placeBirth: string;
  civilStatus: string;
  citizenship: string;
  religion: string;
  bloodType: string;
  weight: number;
  height: number;
  mobileNo: string;
  homePhoneNo: string;
  emailAddress: string;
  onClick: () => void;
}
export function BasicInfoSection({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Personal Information" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={placeholder.gender.label} value={toTitleCase(props.gender)} />
        <InfoItem label={placeholder.dateOfBirth.label} value={formatNonDefaultDate(props.dateBirth)} />
        <InfoItem label={placeholder.placeOfBirth.label} value={toTitleCase(props.placeBirth)} />
        <InfoItem label={placeholder.civilStatus.label} value={toTitleCase(props.civilStatus)} />
        <InfoItem label={placeholder.citizenship.label} value={toTitleCase(props.citizenship)} />
        <InfoItem label={placeholder.religion.label} value={toTitleCase(props.religion)} />
        <InfoItem label={placeholder.bloodType.label} value={toTitleCase(props.bloodType)} />
        <InfoItem label={placeholder.weight.label} value={noneZeroValue(props.weight)} />
        <InfoItem label={placeholder.height.label} value={noneZeroValue(props.height)} />
        <InfoItem label={placeholder.mobileNumber.label} value={props.mobileNo} />
        <InfoItem label={placeholder.homePhoneNo.label} value={props.homePhoneNo} />
        <InfoItem label={placeholder.emailAddress.label} value={props.emailAddress} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
