import { SimpleGrid } from "@mantine/core";
import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { InfoItem } from "@/modules/user/Profile/components/ui/InfoItem";
import inputData from "shared/assets/data/placeholder.json";
import { formatNonDefaultDate, toTitleCase } from "@shared/utils/sharedUtils";

interface Props {
  paymentScheme: string;
  paymentFrequency: string;
  taxExemption: string;
  payrollParameter: string;
  currency: string;
  bank: string;
  accountType: string;
  accountNo: string;
  paymentMode: string;
  minimumWageEarner: boolean;
  holdSalary: boolean;
  onHoldDate: string;
  onClick: () => void;
}
export default function Payroll({ ...props }: Props) {
  const input = inputData.placeholder;

  return (
    <ProfileSectionContainer label="Payroll" onClick={props.onClick}>
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={input.paymentScheme.label} value={props.paymentScheme} />
        <InfoItem label={input.paymentFrequency.label} value={toTitleCase(props.paymentFrequency)} />
        <InfoItem label={input.taxExemption.label} value={toTitleCase(props.taxExemption)} />
        <InfoItem label={input.payrollParameter.label} value={toTitleCase(props.payrollParameter)} />
        <InfoItem label={input.currency.label} value={toTitleCase(props.currency)} />
        <InfoItem label={input.bank.label} value={toTitleCase(props.bank)} />
        <InfoItem label={input.accountType.label} value={toTitleCase(props.accountType)} />
        <InfoItem label={input.accountNumber.label} value={props.accountNo} />
        <InfoItem label={input.paymentMode.label} value={toTitleCase(props.paymentMode)} />
        <InfoItem label={input.minimumWageEarner.label} value={props.minimumWageEarner} />
        <InfoItem label={input.holdSalary.label} value={props.holdSalary} />
        <InfoItem label={input.onHoldDate.label} value={formatNonDefaultDate(props.onHoldDate)} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
