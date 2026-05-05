import { SimpleGrid } from "@mantine/core";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { InfoItem } from "@/modules/user/Profile/components/ui/InfoItem";
import { toTitleCase } from "@shared/utils/sharedUtils";
import inputData from "shared/assets/data/placeholder.json";

interface Props {
  onClick: () => void;
  branch: string;
  division: string;
  section: string;
  position: string;
  employerType: string;
  requireToLog: string;
  union: string;
  payrollGroup: string;
}
export default function JobInformation({ ...props }: Props) {
  const input = inputData.placeholder;
  return (
    <ProfileSectionContainer label="Job Information" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={input.branch.label} value={toTitleCase(props.branch)} />
        <InfoItem label={input.division.label} value={toTitleCase(props.division)} />
        <InfoItem label={input.section.label} value={toTitleCase(props.section)} />
        <InfoItem label={input.positionLevel.label} value={toTitleCase(props.position)} />
        <InfoItem label={input.employerType.label} value={toTitleCase(props.employerType)} />
        <InfoItem label={input.requiredToLog.label} value={props.requireToLog} />
        <InfoItem label={input.unionMember.label} value={toTitleCase(props.union)} />
        <InfoItem label={input.payrollGroup.label} value={props.payrollGroup} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
