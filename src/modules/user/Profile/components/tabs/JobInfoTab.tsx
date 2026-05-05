import { Checkbox, Stack } from "@mantine/core";
import { JobInformation, Payroll, Salary, Timekeeping } from "../section";
import { useProfileQuery } from "@shared/api/lookups";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export function JobInfoTab() {
  const { data } = useProfileQuery();
  if (!data) return undefined;

  const recordInfo = data.recordInformation;
  const jobInfo = recordInfo.workInformation;
  const timekeeping = data.recordInformation.timekeepingInformation;
  const schedule = timekeeping.scheduleInformation;
  const company = jobInfo.company;
  const payroll = data.recordInformation.payrollInformation;
  const salary = payroll.salaryInformation;

  return (
    <Stack>
      <Timekeeping
        timeOption={timekeeping.timeOption.name}
        minutes={timekeeping.timeOption.minutes}
        records={schedule}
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

      <JobInformation
        branches={company.branch.name}
        division={company.division.name}
        department={company.department.name}
        section={company.section.name}
        positionLevel={company.position.name}
        designation={company.designation.name}
        accessNo={jobInfo.accessNo}
        requiredToLog={jobInfo.isRequiredToLog}
        unionMember={jobInfo.union.name}
        employmentStatus={jobInfo.employmentStatus.name}
        employerType={jobInfo.employerType.name}
        startDate={jobInfo.dateStart}
        endDate={jobInfo.dateEnd}
      />

      <Payroll
        paymentSchema={payroll.paymentScheme.name}
        paymentFrequency={payroll.paymentFrequency.name}
        taxExemption={payroll.taxExemption.name}
        payrollParameter={payroll.payrollParameter.name}
        currency={salary.currency.name}
        bank={payroll.bank.name}
        accountType={payroll.bankAccountType.name}
        accountNo={payroll.bankAccountType.accountNo}
        paymentMode={payroll.paymentMode.name}
      />

      <Salary monthly={salary.monthly} dailyRate={salary.daily} hourlyRate={salary.hourly} />
    </Stack>
  );
}
