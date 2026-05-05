import { PayrollItems } from "@/modules/settings/Payroll Parameter/models/response/payrollParameterModel";
import { FormValidateInput, useForm } from "@mantine/form";

export interface PayrollParameterForm {
  code: string;
  name: string;
  payrollItemList: PayrollItems[];
  remarks: string;
}

export const payrollParameter: PayrollParameterForm = {
  code: "",
  name: "",
  payrollItemList: [],
  remarks: "",
};

export const useNewPayrollParameterForm = () =>
  useForm<PayrollParameterForm>({
    mode: "uncontrolled",
    initialValues: payrollParameter,
    validate: baseValidate,
  });

export const useEditPayrollParameterForm = () =>
  useForm<PayrollParameterForm>({
    mode: "uncontrolled",
    initialValues: payrollParameter,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<PayrollParameterForm> = {
  code: (value) => {
    if (value === "") return "Payroll parameter code is required";
    return null;
  },
  name: (value) => {
    if (value.trim() === "") return "Payroll parameter name is required";

    return null;
  },
  // payrollParameterList: (value) => {
  //   if (value.length <= 0) return "Payroll Items is required";
  //   return null;
  // },
};
