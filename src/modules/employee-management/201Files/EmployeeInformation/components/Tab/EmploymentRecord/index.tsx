import { Checkbox, ScrollArea, Stack, Tabs } from "@mantine/core";
import styles from "../../../assets/styles/insideTabs.module.css";
import JobInformation from "./JobInformation";
import Timekeeping from "./Timekeeping";
import Payroll from "./Payroll";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import OtherInformation from "./OtherInformation";
import { booleanToYesNo } from "@shared/utils/sharedUtils";
import { Files201 } from "./Files201";
import Teams from "./Teams";
import { EMProfileByIdResponse } from "@/modules/employee-management/201Files/EmployeeInformation/models/response/emProfileById.types";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { EMPLOYMENTRECORDTAB } from "@/modules/employee-management/201Files/EmployeeInformation/assets/enum";
import { ModalName } from "@/modules/employee-management/201Files/EmployeeInformation/constant";
import { useProfileCompleteness } from "../../../tabStatusContext";
import { IconExclamationCircle } from "@tabler/icons-react";

type Props = {
  items: EMProfileByIdResponse;
};

export function EmploymentRecord({ items }: Props) {
  const store = useFiles201Store();

  const { recordTabs } = useProfileCompleteness();

  const tabPct = Object.fromEntries(recordTabs.map((t) => [t.tab, t]));

  const recordInfo = items.recordInformation;
  const workInfo = recordInfo.workInformation;
  const company = workInfo.company;
  const timekeepingInfo = recordInfo.timekeepingInformation;
  const payrollInfo = recordInfo.payrollInformation;
  const otherInfo = recordInfo.otherInformation;

  const requirements = recordInfo.requirements;

  const tabItems = [
    {
      value: EMPLOYMENTRECORDTAB.JI,
      label: "Job Information",
      component: (
        <JobInformation
          onClick={() => {
            store.setViewRecord(false);
            store.setEditJobInfo(true);
          }}
          branch={company.branch.name}
          division={company.division.name}
          section={company.section.name}
          position={company.position.name}
          employerType={workInfo.employerType.name}
          requireToLog={booleanToYesNo(workInfo.isRequiredToLog)}
          union={workInfo.union.name}
          payrollGroup={payrollInfo?.payrollGroup?.name}
        />
      ),
    },
    {
      value: EMPLOYMENTRECORDTAB.TK,
      label: "Timekeeping",
      component: (
        <Timekeeping
          onClick={() => {
            store.setViewRecord(false);
            store.setEditTimekeeping(true);
          }}
          timeOption={timekeepingInfo?.timeOption?.name}
          gracePeriod={timekeepingInfo?.timeOption.frequency.name}
          minutes={timekeepingInfo?.timeOption.minutes}
          records={timekeepingInfo?.scheduleInformation}
          columns={[
            { accessor: "day", title: "Days of the Week" },
            { accessor: "schedule.id", title: "Schedule" },
            { accessor: "schedule.shiftType.name", title: "Shift Type" },
            {
              accessor: "schedule.timeIn",
              title: "Time In",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.timeIn),
            },
            {
              accessor: "schedule.timeOut",
              title: "Time Out",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.timeOut),
            },
            {
              accessor: "schedule.breakIn",
              title: "Break In",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.breakIn),
            },
            {
              accessor: "schedule.breakOut",
              title: "Break Out",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.breakOut),
            },
            {
              accessor: "isRestDay",
              title: "Rest Day",
              render: (row) => <Checkbox checked={row.schedule.isRestDay} disabled />,
            },
          ]}
        />
      ),
    },
    {
      value: EMPLOYMENTRECORDTAB.PR,
      label: "Payroll",
      component: (
        <Stack className="overflow-y-auto">
          <Payroll
            onClick={() => {
              store.setViewRecord(false);
              store.setEditPayroll(true);
            }}
            paymentScheme={payrollInfo?.paymentScheme.name}
            paymentFrequency={payrollInfo?.paymentFrequency.name}
            taxExemption={payrollInfo?.taxExemption.name}
            payrollParameter={payrollInfo?.payrollParameter.name}
            currency={payrollInfo?.salaryInformation.currency.name}
            bank={payrollInfo?.bank.name}
            accountType={payrollInfo?.bankAccountType.type}
            accountNo={payrollInfo?.bankAccountType.accountNo}
            paymentMode={payrollInfo?.paymentMode.name}
            minimumWageEarner={payrollInfo?.isMinimumWageEarner}
            holdSalary={payrollInfo?.isHoldSalary}
            onHoldDate=""
          />
        </Stack>
      ),
    },
    {
      value: EMPLOYMENTRECORDTAB.AF,
      label: "Additional Files",
      component: (
        <ScrollArea>
          <Stack>
            <Files201
              fileAttachment={requirements.fileAttachment}
              onClick={() => {
                store.setViewRecord(false);
                store.setDialog(ModalName.Requirements);
              }}
            />
            <OtherInformation
              onClick={() => store.setEditOtherInformation(true)}
              columns={[
                { accessor: "title", title: "Title" },
                { accessor: "description", title: "Description" },
              ]}
              records={otherInfo}
            />
          </Stack>
        </ScrollArea>
      ),
    },

    {
      value: EMPLOYMENTRECORDTAB.TM,
      label: "Teams",
      component: (
        <Teams
          onClick={() => {
            store.setViewRecord(false);
            store.setDialog(ModalName.Teams);
          }}
          hasAccess={false}
          records={[]}
          columns={[
            { accessor: "day", title: "Days of the Week" },
            { accessor: "schedule.id", title: "Schedule" },
            { accessor: "schedule.shiftType.name", title: "Shift Type" },
            {
              accessor: "schedule.timeIn",
              title: "Time In",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.timeIn),
            },
            {
              accessor: "schedule.timeOut",
              title: "Time Out",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.timeOut),
            },
            {
              accessor: "schedule.breakIn",
              title: "Break In",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.breakIn),
            },
            {
              accessor: "schedule.breakOut",
              title: "Break Out",
              render: (row) => DateTimeUtils.isoToTimeSecondToPMAM(row.schedule.breakOut),
            },
            {
              accessor: "isRestDay",
              title: "Rest Day",
              render: (row) => <Checkbox checked={row.schedule.isRestDay} disabled />,
            },
          ]}
        />
      ),
    },
  ];

  return (
    <Tabs variant="none" defaultValue={EMPLOYMENTRECORDTAB.JI} className="h-full">
      <Stack className="h-[8%]">
        <Tabs.List className={styles.tabsList}>
          {tabItems.map((item, index) => {
            const completeness = tabPct[item.value];

            return (
              <Tabs.Tab
                key={index}
                classNames={{ tab: `${styles.tabLabel} px-10` }}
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
            <Stack className="h-full gap-6"> {item.component}</Stack>
          </Tabs.Panel>
        ))}
      </Stack>
    </Tabs>
  );
}
