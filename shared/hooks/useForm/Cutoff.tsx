import { FormValidateInput, useForm } from "@mantine/form";

export interface CutoffForm {
  coverageDate: { DateFrom: string; DateTo: string };
  code: string;
  name: string;
  paymentFrequency: string;
  period: string;
  payrollGroup: string;
  date: string | null;
  remarks: string;
}

export const cutoff: CutoffForm = {
  coverageDate: { DateFrom: "", DateTo: "" },
  code: "",
  name: "",
  paymentFrequency: "",
  period: "",
  payrollGroup: "",
  date: "",
  remarks: "",
};

export const useNewCutoffForm = () =>
  useForm<CutoffForm>({
    mode: "uncontrolled",
    initialValues: cutoff,
    validate: baseValidate,
  });

export const useEditCutoffForm = () =>
  useForm<CutoffForm>({
    mode: "uncontrolled",
    initialValues: cutoff,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<CutoffForm> = {
  coverageDate: {
    DateFrom: (value, values) => {
      if (value === null || value === "") return "Date From is required";
      if (value > values.coverageDate.DateTo!) return "Date From must be before Date To";
      return null;
    },
    DateTo: (value, values) => {
      if (value === null || value === "") return "Date To is required";
      if (value < values.coverageDate.DateFrom!) return "Date To must be after Date From";
      return null;
    },
  },
  code: (value) => {
    if (value === "") return "Code is required";
    return null;
  },
  name: (value) => {
    if (value.trim() === "") return "Name is required";

    return null;
  },
  paymentFrequency: (value) => {
    if (value === "") return "Payment Frequency is required";
    return null;
  },
  period: (value) => {
    if (value === "") return "Period is required";
    return null;
  },
  payrollGroup: (value) => {
    if (value === "") return "Payroll Group is required";
    return null;
  },
  date: (value) => {
    if (value === "") return "Date is required";
    return null;
  },

  remarks: (value) => {
    if (value === "") return "Remarks is required";
    return null;
  },
};
