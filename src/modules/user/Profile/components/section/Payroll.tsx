import { SimpleGrid } from "@mantine/core";
import { ProfileSectionContainer } from "../ui/ProfileSectionContainer";
import { InfoItem } from "../ui/InfoItem";
import labelData from "shared/assets/data/placeholder.json";

interface Props {
  paymentSchema: string;
  paymentFrequency: string;
  taxExemption: string;
  payrollParameter: string;
  currency: string;
  bank: string;
  accountType: string;
  accountNo: string;
  paymentMode: string;
}

export function Payroll({ ...props }: Props) {
  const label = labelData.placeholder;
  return (
    <ProfileSectionContainer label="Payroll">
      <SimpleGrid className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        <InfoItem label={label.paymentScheme.label} value={props.paymentSchema} />
        <InfoItem label={label.paymentFrequency.label} value={props.paymentFrequency} />
        <InfoItem label={label.taxExemption.label} value={props.taxExemption} />
        <InfoItem label={label.payrollParameter.label} value={props.payrollParameter} />
        <InfoItem label={label.currency.label} value={props.currency} />
        <InfoItem label={label.bank.label} value={props.bank} />
        <InfoItem label={label.accountType.label} value={props.accountType} />
        <InfoItem label={label.accountNumber.label} value={props.accountNo} />
        <InfoItem label={label.paymentMode.label} value={props.paymentMode} />
      </SimpleGrid>
    </ProfileSectionContainer>
  );
}
