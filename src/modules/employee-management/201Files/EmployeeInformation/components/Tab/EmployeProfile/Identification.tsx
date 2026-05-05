import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { SimpleGrid } from "@mantine/core";
import { InfoItem } from "@/modules/user/Profile/components/ui/InfoItem";
import { placeholder } from "shared/assets/data/placeholder.json";

interface Props {
  sssNo: string;
  hdmfNo: string;
  philHealthNo: string;
  gsisNo: string;
  driverLicense: string;
  tinNo: string;
  passport: string;
  rdoNo: string;
  onClick: () => void;
}

export default function Identifications({ ...props }: Props) {
  return (
    <ProfileSectionContainer label="Identifications" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={placeholder.sssNo.label} value={props.sssNo} />
        <InfoItem label={placeholder.hdmfNo.label} value={props.hdmfNo} />
        <InfoItem label={placeholder.philHealthNo.label} value={props.philHealthNo} />
        <InfoItem label={placeholder.gsisNo.label} value={props.gsisNo} />
        <InfoItem label={placeholder.driverLicense.label} value={props.driverLicense} />
        <InfoItem label={placeholder.tinNo.label} value={props.tinNo} />
        <InfoItem label={placeholder.passport.label} value={props.passport} />
        <InfoItem label={placeholder.rdoNo.label} value={props.rdoNo} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
