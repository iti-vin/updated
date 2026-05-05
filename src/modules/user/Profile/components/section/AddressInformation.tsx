import { SimpleGrid } from "@mantine/core";
import { InfoItem } from "../ui/InfoItem";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import data from "shared/assets/data/placeholder.json";

interface Props {
  onClick: () => void;
  presentAddress: string;
  zipCode: string;
  landline: string;
  mobileNumber: string;
  permanentAddress: string;
  permanentZipCode: string;
  permanentLandline: string;
  permanentMobileNumber: string;
}
export function AddressInformation({ ...props }: Props) {
  const label = data.placeholder;
  return (
    <ProfileSectionContainer label="Address Information" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={label.presentAddress.label} value={props.presentAddress} />
        <InfoItem label={label.zipCode.label} value={props.zipCode} />
        <InfoItem label={label.landline.label} value={props.landline} />
        <InfoItem label={label.mobileNumber.label} value={props.mobileNumber} />
        <InfoItem label={label.permanentAddress.label} value={props.permanentAddress} />
        <InfoItem label={label.zipCode.label} value={props.permanentZipCode} />
        <InfoItem label={label.landline.label} value={props.permanentLandline} />
        <InfoItem label={label.mobileNumber.label} value={props.permanentMobileNumber} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
