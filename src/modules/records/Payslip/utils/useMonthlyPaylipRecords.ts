import { toTitleCase } from "@shared/utils/sharedUtils";
import { usePayslipData } from "../hooks/usePayslipQuery";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export interface CompanyDetailsProps {
  employeeId: number;
}
export default function useMonthlyPayslipRecords() {
  const companyRecords = ({ employeeId }: CompanyDetailsProps) => {
    const { companyData } = usePayslipData(employeeId);

    const company = companyData?.items?.[0];
    const companyName = toTitleCase(company?.name.businessName || "Business name not found");
    const companyAddress = toTitleCase(company?.address.fullAddress || "Address not found");
    const companyContact = toTitleCase(company?.contact.email || "no contact available");
    return { companyName, companyAddress, companyContact };
  };

  const employeeWorkData = ({ id }: { id: number }) => {
    const { workInformation } = usePayslipData(id);

    const employeeName = toTitleCase(workInformation?.personalInformation.name.formalName || "name not found");
    const employeeDesignation = toTitleCase(
      workInformation?.workInformation?.designation?.name || "designation not found"
    );
    const employeePosition = toTitleCase(workInformation?.workInformation?.position?.name || "position not found");
    const employeeDepartment = toTitleCase(
      workInformation?.workInformation?.department?.name || "department not found"
    );

    return {
      employeeName,
      employeeDesignation,
      employeePosition,
      employeeDepartment,
    };
  };

  const timeKeeping = ({ id }: { id: number }) => {
    const { payrollDetails } = usePayslipData(id);

    const payPeriod = payrollDetails?.timekeeping.cutOff.period.name || "pay period not found";
    const payOutDate = DateTimeUtils.getIsoDateWord(
      payrollDetails?.timekeeping.cutOff.datePayoutSchedule || "pay not found"
    );
    const totalWorkedDays = payrollDetails?.employees[0].timekeepingDetails.filter(
      (d) => d.dayType.type === "Regular Day" || d.dayType.type === "Legal Holiday"
    ).length;
    const daysPresent = payrollDetails?.employees[0].timekeepingDetails.filter(
      (d) => (d.dayType.type === "Regular Day" || d.dayType.type === "Legal Holiday") && d.dayType.hourType.regular > 0
    ).length;

    const daysWorked = `${daysPresent} of ${totalWorkedDays}`;
    return { payPeriod, payOutDate, daysWorked };
  };

  return { companyRecords, employeeWorkData, timeKeeping };
}
