import { Modal } from "@shared/components";
import { useFiles201Store } from "../../../store";
import { Stack, Tabs } from "@mantine/core";
import styles from "../../../assets/styles/outsideTab.module.css";
import { TabNames } from "@shared/assets/enums/Modal";
import { EmployeeBenefits } from "../../Tab/EmployeeBenefits";
import { useEMProfileByIdQuery } from "../../../queries";
import { EmployeeProfile, EmploymentRecord, Form2316 } from "../../Tab";
import { EmployeeDetails } from "../../EmployeeDetails";
import { ProfileCompletenessProvider, useProfileCompleteness } from "../../../tabStatusContext";
import { IconExclamationCircle } from "@tabler/icons-react";
import { ModalName } from "../../../constant";
import { section } from "shared/assets/data/employee-information.json";

function ViewRecordContent({ profileItem }: { profileItem: any }) {
  const store = useFiles201Store();
  const { allTabs, overallPercentage } = useProfileCompleteness();

  const profileTabKeys = [
    section.personal.key,
    section.identification.key,
    section.family.key,
    section.contacts.key,
    section.educationalAttainment.key,
    section.employmentHistory.key,
  ];

  const recordTabKeys = [
    section.jobInformation.key,
    section.timekeeping.key,
    section.payroll.key,
    section.additionalFiles.key,
  ];

  const profileTabs = allTabs.filter((t) => profileTabKeys.includes(t.tab));
  const recordTabs = allTabs.filter((t) => recordTabKeys.includes(t.tab));

  const profilePct = Math.round(profileTabs.reduce((acc, t) => acc + t.percentage, 0) / profileTabs.length);

  const recordPct = Math.round(recordTabs.reduce((acc, t) => acc + t.percentage, 0) / recordTabs.length);

  const tabLabelMap: Record<string, string> = {
    PersonalInformation: section.personal.label,
    Identification: section.identification.label,
    Family: section.family.label,
    Contacts: section.contacts.label,
    EducationalAttainment: section.educationalAttainment.label,
    EmploymentHistory: section.employmentHistory.label,
    JobInformation: section.jobInformation.label,
    Timekeeping: section.timekeeping.label,
    Payroll: section.payroll.label,
    AdditionalFiles: section.additionalFiles.label,
  };

  const tabActionMap: Record<string, () => void> = {
    PersonalInformation: () => {
      store.setViewRecord(false);
      store.setEditInformation(true);
    },
    Identification: () => {
      store.setViewRecord(false);
      store.setEditInformation(true);
    },
    Family: () => {
      store.setViewRecord(false);
      store.setEditInformation(true);
    },
    Contacts: () => {
      store.setViewRecord(false);
      store.setEditInformation(true);
    },
    EducationalAttainment: () => {
      store.setViewRecord(false);
      store.setEditInformation(true);
    },
    EmploymentHistory: () => {
      store.setViewRecord(false);
      store.setEditInformation(true);
    },
    JobInformation: () => {
      store.setViewRecord(false);
      store.setEditJobInfo(true);
    },
    Timekeeping: () => {
      store.setViewRecord(false);
      store.setEditTimekeeping(true);
    },
    Payroll: () => {
      store.setViewRecord(false);
      store.setEditPayroll(true);
    },
    AdditionalFiles: () => {
      store.setViewRecord(false);
      store.setDialog(ModalName.Requirements);
    },
  };

  const orderedAllTabKeys = [...profileTabKeys, ...recordTabKeys];
  const firstIncompleteTab = orderedAllTabKeys
    .map((key) => allTabs.find((t) => t.tab === key))
    .find((tab) => tab && tab.percentage < 100);

  const workInfo = profileItem.recordInformation.workInformation;

  const isComplete = overallPercentage === 100;
  const incompleteStep = firstIncompleteTab
    ? `Current Step: ${tabLabelMap[firstIncompleteTab.tab] ?? firstIncompleteTab.tab}`
    : "All steps complete";
  const incompleteAction = firstIncompleteTab ? tabActionMap[firstIncompleteTab.tab] : undefined;

  const TabItems = [
    {
      value: TabNames.EmployeeProfile,
      label: "Employee Profile",
      pct: profilePct,
      component: <EmployeeProfile items={profileItem} />,
    },
    {
      value: TabNames.EmploymentRecord,
      label: "Employment Record",
      pct: recordPct,
      component: <EmploymentRecord items={profileItem} />,
    },
    {
      value: TabNames.EmployeeBenefits,
      label: "Employee Benefits",
      pct: null,
      component: <EmployeeBenefits />,
    },
    {
      value: TabNames.Form2316,
      label: "Form 2316 (Previous)",
      pct: null,
      component: <Form2316 />,
    },
  ];

  return (
    <Stack className="w-full h-full" p={0} gap={10}>
      <EmployeeDetails
        onClick={() => {
          store.setViewRecord(false);
          store.setEditInformation(true);
        }}
        isComplete={isComplete}
        incompleteStep={incompleteStep}
        onContinue={incompleteAction}
        image={profileItem.personalInformation.photo}
        name={profileItem.personalInformation.name?.formalName}
        employmentStatus={workInfo.employmentStatus?.name}
        code={profileItem?.code}
        accessNo={workInfo?.accessNo}
        startDate={workInfo?.dateStart}
        regularizationDate={workInfo?.dateRegularize}
        endDate={workInfo?.dateEnd}
        designation={workInfo.company.designation?.name}
        department={workInfo.company.department?.name}
        scheduler={profileItem.recordInformation.scheduler?.name}
        reviewer={profileItem.recordInformation.reviewer?.name}
        approver={profileItem.recordInformation.approver?.name}
        progress={overallPercentage}
      />

      <Stack className="h-[56%]" p={0} gap={0}>
        <Tabs defaultValue={TabNames.EmployeeProfile} className="h-full justify-between">
          <Stack className="h-[10%]">
            <Tabs.List>
              {TabItems.map((item, index) => (
                <Tabs.Tab
                  key={index}
                  classNames={{ tab: styles.tabLabel }}
                  value={item.value}
                  rightSection={item.pct !== null ? <IconExclamationCircle color="var(--warning-red)" /> : null}>
                  {item.label}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Stack>

          <Stack className="h-[90%] overflow-hidden">
            {TabItems.map((item, index) => (
              <Tabs.Panel key={index} value={item.value} className="h-full overflow-hidden">
                <Stack className="h-full overflow-hidden" gap={0} p={0}>
                  {item.component}
                </Stack>
              </Tabs.Panel>
            ))}
          </Stack>
        </Tabs>
      </Stack>
    </Stack>
  );
}

export function ViewRecord() {
  const store = useFiles201Store();
  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  if (!profileItem) return undefined;

  return (
    <Modal
      size="xl"
      opened={store.isOpenViewRecord}
      onClose={() => store.setViewRecord(false)}
      header="Employee Details"
      children={
        <ProfileCompletenessProvider data={profileItem}>
          <ViewRecordContent profileItem={profileItem} />
        </ProfileCompletenessProvider>
      }
    />
  );
}
