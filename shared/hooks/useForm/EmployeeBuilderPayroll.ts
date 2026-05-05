import { useForm } from "@mantine/form";

interface LookupProps {
  Id: number;
  Name: string;
  Code?: string;
  Type?: string;
  AccountNo?: string;
}

export interface EmployeeBuilderPayrollPayload {
  Scheme: LookupProps;
  Frequency: LookupProps;
  MonthlyRate: number;
  Currency: LookupProps;
  TaxExemption: LookupProps;
  Parameter: LookupProps;
  PaymentMode: LookupProps;
  Bank: LookupProps;
  AccountType: LookupProps;
  Code: string;
  Guid: string;
  isComplete: string;
}

const lookupValues: LookupProps = {
  Id: 0,
  Name: "",
  Code: "",
  Type: "",
  AccountNo: "",
};

export const employeeBuilderPayrollValues: EmployeeBuilderPayrollPayload = {
  Scheme: lookupValues,
  Frequency: lookupValues,
  MonthlyRate: 0,
  Currency: lookupValues,
  TaxExemption: lookupValues,
  Parameter: lookupValues,
  PaymentMode: lookupValues,
  Bank: lookupValues,
  AccountType: lookupValues,
  Code: "",
  Guid: "",
  isComplete: "",
};

export const useEmployeeBuilderPayrollForm = () =>
  useForm<EmployeeBuilderPayrollPayload>({
    mode: "controlled",
    initialValues: employeeBuilderPayrollValues,
  });
