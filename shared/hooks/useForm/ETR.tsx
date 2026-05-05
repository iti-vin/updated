import { FormValidateInput, useForm } from "@mantine/form";

export interface FormRequestETR {
  EmployeeName?: string;
  DateFiled: string | null;
  LogTime: string;
  Reason: string;
  ForEmployeeId: number;
}

export const FormRequestValuesETR: FormRequestETR = {
  EmployeeName: "",
  DateFiled: null,
  LogTime: "",
  Reason: "",
  ForEmployeeId: 0,
};

export const useNewEmployeeTimeRecordForm = () =>
  useForm<FormRequestETR>({
    mode: "uncontrolled",
    initialValues: FormRequestValuesETR,
    validate: baseValidate,
  });

export const baseValidate: FormValidateInput<FormRequestETR> = {
  DateFiled: (value) => {
    if (value === null || value === "") return "Date is required";
    return null;
  },
  Reason: (value) => {
    if (value === "") return "Reason is required";
    return null;
  },
  ForEmployeeId: (value: number) => {
    if (value === 0) return "Employee Name is required";
    return null;
  },
  LogTime: (value) => {
    if (value === "") return "Reason is required";
    return;
  },
};
