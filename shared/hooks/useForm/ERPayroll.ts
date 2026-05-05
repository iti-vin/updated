import { useForm } from "@mantine/form";

export interface ERPayrollFormProps {
  Currency: LookUpProps;
  PaymentMode: LookUpProps;
  PayrollBenefits: LookUpProps;
  Bank: LookUpProps;
  AccountType: LookUpProps;
  IsMinimum: boolean;
}

interface LookUpProps {
  Id: number;
  Code?: string;
  Name: string;
  AccountNo?: number;
}

const lookUpValues: LookUpProps = {
  Id: 0,
  Code: "",
  Name: "",
  AccountNo: 0,
};

export const erPayrollFormValues: ERPayrollFormProps = {
  Currency: lookUpValues,
  PaymentMode: lookUpValues,
  PayrollBenefits: lookUpValues,
  Bank: lookUpValues,
  AccountType: lookUpValues,
  IsMinimum: false,
};

export const useEditERPayrollForm = () =>
  useForm<ERPayrollFormProps>({
    mode: "controlled",
    initialValues: erPayrollFormValues,
  });
