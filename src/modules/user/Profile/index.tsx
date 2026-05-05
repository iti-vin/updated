import { Stack } from "@mantine/core";
import { Modal, ProfileHeader, ProfilePageHeader } from "./components";
import Avatar from "shared/assets/images/avatar.png";
import { useProfileQuery } from "@shared/api/lookups";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { ProfileTab, ProfileTabProps } from "./components/ui/ProfileTab";
import { AdditionalFilesTab, ExperiencesTab, FamilyTab, JobInfoTab, PersonalInfoTab } from "./components/tabs";

enum ProfileTabName {
  PersonalInformation = "PersonalInformation",
  Family = "Family",
  Experiences = "Experiences",
  JobInformation = "JobInformation",
  AdditionalFiles = "AdditionalFiles",
}

export function Profile() {
  const { data } = useProfileQuery();
  if (!data) return undefined;

  const company = data.recordInformation.workInformation.company;

  if (!company) return undefined;

  const profileTabItems: ProfileTabProps[] = [
    { key: ProfileTabName.PersonalInformation, element: <PersonalInfoTab />, label: "Personal Information" },
    { key: ProfileTabName.Family, element: <FamilyTab />, label: "Family" },
    { key: ProfileTabName.Experiences, element: <ExperiencesTab />, label: "Experiences" },
    { key: ProfileTabName.JobInformation, element: <JobInfoTab />, label: "Job Information" },
    { key: ProfileTabName.AdditionalFiles, element: <AdditionalFilesTab />, label: "Additional Files" },
  ];

  return (
    <Stack className="h-full p-4">
      <title>Profile</title>
      <Stack className="bg-white h-full w-full p-8 rounded-lg">
        <ProfilePageHeader title="Profile" subtitle="Manage and update your personal and work-related details" />
        <ProfileHeader
          avatar={Avatar}
          employeeName={toTitleCase(data.personalInformation.name.formalName)}
          employeeCode={data.code!}
          designation={toTitleCase(company.designation.name)}
          department={toTitleCase(company.department.name)}
          scheduler=""
          approver=""
          reviewer=""
        />
        <ProfileTab tabs={profileTabItems} defaultValue={ProfileTabName.PersonalInformation} />
      </Stack>
      <Modal />
    </Stack>
  );
}
