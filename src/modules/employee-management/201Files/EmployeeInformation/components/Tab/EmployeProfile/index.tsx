import { ScrollArea, Stack, Tabs } from "@mantine/core";
import styles from "../../../assets/styles/insideTabs.module.css";
import Identifications from "./Identification";
import { BasicInfoSection } from "./BasicInfoSection";
import { AddressSection } from "./AddressSection";
import FamilySection from "./FamilySection";
import { TableSection } from "./TableSection";
import { formatNonDefaultDate, handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import { EMProfileByIdResponse } from "@/modules/employee-management/201Files/EmployeeInformation/models/response/emProfileById.types";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { EMPLOYEEPROFILETAB } from "@/modules/employee-management/201Files/EmployeeInformation/assets/enum";
import { ModalName } from "@/modules/employee-management/201Files/EmployeeInformation/constant";
import { useProfileCompleteness } from "../../../tabStatusContext";
import { IconExclamationCircle } from "@tabler/icons-react";

type Props = {
  items: EMProfileByIdResponse;
};

export function EmployeeProfile({ items }: Props) {
  const store = useFiles201Store();

  const { profileTabs } = useProfileCompleteness();

  const tabPct = Object.fromEntries(profileTabs.map((t) => [t.tab, t]));

  const personal = items.personalInformation;
  const address = personal.address;
  const identification = personal.identification;
  const family = personal.familyInformation;
  const dependents = personal.dependents;
  const contacts = personal.contactPersons;
  const education = personal.educationalAttainments;
  const employmentHistory = personal.employmentHistory;

  const tabItems = [
    {
      value: EMPLOYEEPROFILETAB.PI,
      label: "Personal",
      component: (
        <ScrollArea type="never" className="h-full">
          <Stack>
            <BasicInfoSection
              onClick={() => {
                store.setViewRecord(false);
                store.setDialog(ModalName.BasicInformation);
              }}
              gender={personal.gender.name}
              dateBirth={personal.birthDate}
              placeBirth={personal.birthPlace}
              civilStatus={personal.civilStatus.name}
              citizenship={personal.citizenship.name}
              religion={personal.religion.name}
              bloodType={personal.bloodType.name}
              weight={personal.weight}
              height={personal.height}
              mobileNo={personal.contact.mobileNo}
              homePhoneNo={personal.contact.telephoneNo}
              emailAddress={personal.contact.email}
            />
            <AddressSection
              onClick={() => {
                store.setViewRecord(false);
                store.setDialog(ModalName.Address);
              }}
              presentAddress={address.home}
              presentZipCode={address.homeZipCode.name}
              presentHomePhoneNo=""
              presentMobileNo=""
              permanentAddress={address.provincial}
              permanentZipCode={address.provincialZipCode.name}
              permanentHomePhoneNo=""
              permanentMobileNo=""
            />
          </Stack>
        </ScrollArea>
      ),
    },
    {
      value: EMPLOYEEPROFILETAB.ID,
      label: "Identifications",
      component: (
        <Identifications
          onClick={() => {
            store.setViewRecord(false);
            store.setDialog(ModalName.Identification);
          }}
          sssNo={identification.sssNo}
          hdmfNo={identification.hdmfNo}
          philHealthNo={identification.phicNo}
          gsisNo={identification.gsisNo}
          driverLicense={identification.driversLicenseNo}
          tinNo={identification.tinNo}
          passport={identification.passportNo}
          rdoNo={identification.rdoCode}
        />
      ),
    },
    {
      value: EMPLOYEEPROFILETAB.FAM,
      label: "Family",
      component: (
        <ScrollArea type="never">
          <Stack>
            <FamilySection
              onClick={() => {
                store.setViewRecord(false);
                store.setDialog(ModalName.Family);
              }}
              spouseName={family.spouseName}
              spouseBirthdate={family.spouseBirthDate}
              spouseOccupation={family.spouseOccupation}
              spouseEmployer={family.spouseEmployer}
              fatherName={family.fatherName}
              fatherBirthdate={family.fatherBirthDate}
              fatherOccupation={family.fatherOccupation}
              motherName={family.motherName}
              motherBirthdate={family.motherBirthDate}
              motherOccupation={family.motherOccupation}
            />

            <TableSection
              label="Dependents"
              onClick={() => {
                store.setViewRecord(false);
                store.setDialog(ModalName.Dependents);
              }}
              records={dependents}
              columns={[
                { accessor: "name", title: "Name", render: (row) => handleNameSuffixEmployee(row.name) },
                { accessor: "relationship", title: "Relationship" },
                {
                  accessor: "birthDate",
                  title: "Date of Birth",
                  render: (row) => (row.birthDate ? formatNonDefaultDate(row.birthDate) : null),
                },
                { accessor: "gender.name", title: "Gender" },
                { accessor: "civilStatus.name", title: "Civil Status" },
                { accessor: "studying", title: "Is Studying", render: (row) => (row.studying ? "Yes" : "No") },
              ]}
            />
          </Stack>
        </ScrollArea>
      ),
    },
    {
      value: EMPLOYEEPROFILETAB.CON,
      label: "Contacts",
      component: (
        <TableSection
          label="Contacts"
          onClick={() => {
            store.setViewRecord(false);
            store.setDialog(ModalName.Contacts);
          }}
          records={contacts}
          columns={[
            {
              accessor: "name",
              title: placeholder.name.label,
              render: (row) => (row.name ? handleNameSuffixEmployee(row.name) : ""),
            },
            {
              accessor: "address",
              title: placeholder.address.label,
              render: (row) => (row.address ? toTitleCase(row.address) : ""),
            },
            {
              accessor: "contactNo",
              title: placeholder.number.label,
            },
            {
              accessor: "relationship",
              title: placeholder.relationship.label,
              render: (row) => (row.relationship ? toTitleCase(row.relationship) : ""),
            },
          ]}
        />
      ),
    },
    {
      value: EMPLOYEEPROFILETAB.EDA,
      label: "Educational Attainment",
      component: (
        <TableSection
          label="Educational Attainment"
          onClick={() => {
            store.setViewRecord(false);
            store.setDialog(ModalName.Educational);
          }}
          records={education}
          columns={[
            {
              accessor: "course",
              title: placeholder.course.label,
              render: (row) => (row.course ? toTitleCase(row.course) : ""),
            },
            {
              accessor: "school",
              title: placeholder.school.label,
              render: (row) => (row.school ? toTitleCase(row.school) : ""),
            },
            {
              accessor: "address",
              title: placeholder.address.label,
              render: (row) => (row.address ? toTitleCase(row.address) : ""),
            },
            {
              accessor: "attainment",
              title: placeholder.attainment.label,
              render: (row) => (row.attainment ? toTitleCase(row.attainment.name) : ""),
            },
            {
              accessor: "attainmentStatus",
              title: placeholder.attainmentStatus.label,
              render: (row) => (row.attainmentStatus ? toTitleCase(row.attainmentStatus.name) : ""),
            },
          ]}
        />
      ),
    },
    {
      value: EMPLOYEEPROFILETAB.EMP,
      label: "Employment History",
      component: (
        <TableSection
          label="Employment History"
          onClick={() => {
            store.setViewRecord(false);
            store.setDialog(ModalName.EmploymentHistories);
          }}
          records={employmentHistory}
          columns={[
            {
              accessor: "company",
              title: placeholder.company.label,
              render: (row) => (row.company ? toTitleCase(row.company) : ""),
            },
            {
              accessor: "employeeStatus",
              title: placeholder.employeeStatus.label,
              render: (row) => (row.employeeStatus ? toTitleCase(row.employeeStatus) : ""),
            },
            {
              accessor: "salary",
              title: placeholder.salary.label,
              render: (row) => (row.salary ? toTitleCase(row.salary) : ""),
            },
            {
              accessor: "position",
              title: placeholder.positon.label,
              render: (row) => (row.position ? toTitleCase(row.position) : ""),
            },
            {
              accessor: "startDate",
              title: placeholder.startDate.label,
              render: (row) => (row.startDate ? formatNonDefaultDate(row.startDate) : ""),
            },
            {
              accessor: "endDate",
              title: placeholder.endDate.label,
              render: (row) => (row.endDate ? formatNonDefaultDate(row.endDate) : ""),
            },
            {
              accessor: "reason",
              title: placeholder.reason.label,
              render: (row) => (row.reason ? toTitleCase(row.reason) : ""),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <Stack className="h-full w-full" p={0} gap={0}>
      <Tabs variant="none" defaultValue={EMPLOYEEPROFILETAB.PI} className="h-full">
        <Stack className="h-[8%]">
          <Tabs.List className={styles.tabsList}>
            {tabItems.map((item, index) => {
              const completeness = tabPct[item.value];

              return (
                <Tabs.Tab
                  key={index}
                  classNames={{ tab: `${styles.tabLabel} px-4` }}
                  value={item.value}
                  rightSection={completeness ? <IconExclamationCircle color="var(--warning-red)" /> : null}>
                  {item.label}
                </Tabs.Tab>
              );
            })}
          </Tabs.List>
        </Stack>

        <Stack className="h-[92%] pt-5">
          {tabItems.map((item, index) => (
            <Tabs.Panel key={index} value={item.value} className="h-full">
              <Stack className="h-full" gap={0} p={0}>
                {item.component}
              </Stack>
            </Tabs.Panel>
          ))}
        </Stack>
      </Tabs>
    </Stack>
  );
}
