import { SimpleGrid } from "@mantine/core";
import { InfoItem } from "../ui/InfoItem";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import labelData from "shared/assets/data/placeholder.json";

interface Props {
  monthly: number;
  dailyRate: number;
  hourlyRate: number;
}

export function Salary({ ...props }: Props) {
  const label = labelData.placeholder;
  return (
    <ProfileSectionContainer label="Salary">
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={label.monthlyRate.label} value={`PHP ${props.monthly.toFixed(2)}`} />
        <InfoItem label={label.dailyRate.label} value={`PHP ${props.dailyRate.toFixed(2)}`} />
        <InfoItem label={label.hourlyRate.label} value={`PHP ${props.hourlyRate.toFixed(2)}`} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
