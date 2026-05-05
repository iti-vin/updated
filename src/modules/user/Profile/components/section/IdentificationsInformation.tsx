import { SimpleGrid } from "@mantine/core";
import { InfoItem } from "../ui/InfoItem";
import data from "shared/assets/data/placeholder.json";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";

interface Props {
  sssNo: string;
  hdmfNo: string;
  philHealthNo: string;
  gsisNo: string;
  driverLicense: string;
  tinNo: string;
  passportNo: string;
  rdoNo: string;
}
export function IndentificationsInformation({ ...props }: Props) {
  const label = data.placeholder;

  return (
    <ProfileSectionContainer label="Identification Information">
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={label.sssNo.label} value={props.sssNo} />
        <InfoItem label={label.hdmfNo.label} value={props.hdmfNo} />
        <InfoItem label={label.philHealthNo.label} value={props.philHealthNo} />
        <InfoItem label={label.gsisNo.label} value={props.gsisNo} />
        <InfoItem label={label.driverLicense.label} value={props.driverLicense} />
        <InfoItem label={label.tinNo.label} value={props.tinNo} />
        <InfoItem label={label.passport.label} value={props.passportNo} />
        <InfoItem label={label.rdoNo.label} value={props.rdoNo} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
