import { InfoItem } from "@/modules/user/Profile/components/ui/InfoItem";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { SimpleGrid } from "@mantine/core";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";

interface Props {
  presentAddress: string;
  presentZipCode: string;
  presentHomePhoneNo: string;
  presentMobileNo: string;
  permanentAddress: string;
  permanentZipCode: string;
  permanentHomePhoneNo: string;
  permanentMobileNo: string;
  onClick: () => void;
}

export function AddressSection({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Address Information" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={placeholder.presentAddress.label} value={toTitleCase(props.presentAddress)} />
        <InfoItem label={placeholder.zipCode.label} value={props.presentZipCode} />
        <InfoItem label={placeholder.homePhoneNo.label} value={props.presentHomePhoneNo} />
        <InfoItem label={placeholder.mobileNumber.label} value={props.presentMobileNo} />
        <InfoItem label={placeholder.permanentAddress.label} value={toTitleCase(props.permanentAddress)} />
        <InfoItem label={placeholder.zipCode.label} value={props.permanentZipCode} />
        <InfoItem label={placeholder.homePhoneNo.label} value={props.permanentHomePhoneNo} />
        <InfoItem label={placeholder.mobileNumber.label} value={props.permanentMobileNo} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
