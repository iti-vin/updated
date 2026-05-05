import { FormValidateInput, useForm } from "@mantine/form";

interface PayrollProcessingRecordForm {
  tkProcess: string;
  coverageDates: string;
  payroll: {
    processName: string;
    frequency: string;
    period: string;
    group: string;
    date: string;
    options: { name: string }[];
  };
  reason: string;
}

export const payrollProcessingRecordValues: PayrollProcessingRecordForm = {
  tkProcess: "",
  coverageDates: "",
  payroll: {
    processName: "",
    frequency: "",
    period: "",
    group: "",
    date: "",
    options: [],
  },
  reason: "",
};

export const useNewRecordPayrollProcessing = () =>
  useForm<PayrollProcessingRecordForm>({
    mode: "uncontrolled",
    initialValues: payrollProcessingRecordValues,
    validate: baseValidate,
  });

const baseValidate: FormValidateInput<PayrollProcessingRecordForm> = {
  tkProcess: (value) => (value.trim().length === 0 ? "TK Process is required" : null),
  payroll: {
    processName: (value) => (value.trim().length === 0 ? "Payroll Process Name is required" : null),
  },
};
