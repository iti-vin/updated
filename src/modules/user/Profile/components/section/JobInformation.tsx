import { SimpleGrid } from "@mantine/core";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { InfoItem } from "../ui/InfoItem";
import labelData from "shared/assets/data/placeholder.json";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface Props {
  branches: string;
  division: string;
  department: string;
  section: string;
  positionLevel: string;
  designation: string;
  accessNo: string;
  requiredToLog: boolean;
  unionMember: string;
  employmentStatus: string;
  employerType: string;
  startDate: string;
  endDate: string;
}

export function JobInformation({ ...props }: Props) {
  const label = labelData.placeholder;
  return (
    <ProfileSectionContainer label="Job Information">
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={label.branch.label} value={toTitleCase(props.branches)} />
        <InfoItem label={label.division.label} value={toTitleCase(props.division)} />
        <InfoItem label={label.department.label} value={toTitleCase(props.department)} />
        <InfoItem label={label.section.label} value={toTitleCase(props.section)} />
        <InfoItem label={label.positionLevel.label} value={toTitleCase(props.positionLevel)} />
        <InfoItem label={label.designation.label} value={toTitleCase(props.designation)} />
        <InfoItem label={label.accessNumber.label} value={props.accessNo} />
        <InfoItem label={label.requiredToLog.label} value={props.requiredToLog ? "Yes" : "No"} />
        <InfoItem label={label.unionMember.label} value={toTitleCase(props.unionMember)} />
        <InfoItem label={label.employeeStatus.label} value={toTitleCase(props.employmentStatus)} />
        <InfoItem label={label.employerType.label} value={toTitleCase(props.employerType)} />
        <InfoItem label={label.startDate.label} value={DateTimeUtils.getIsoDateFullWord(props.startDate)} />
        <InfoItem label={label.endDate.label} value={DateTimeUtils.getIsoDateFullWord(props.endDate)} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
