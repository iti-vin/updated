import { FormValidateInput, useForm } from "@mantine/form";
import { useValidate } from "../useValidation";

export interface FilingRequestMLI {
  DateFiled: string | null;
  LogType: { Id: number; Name: string };
  TimeInOut: string;
  Reason: string;
  FileAttachment?: any;
  EmployeeName?: string;

  ReferenceNo?: string;
  UploadedFile?: any;
}

export const filingRequestMLValues: FilingRequestMLI = {
  DateFiled: null,
  LogType: { Id: 0, Name: "" },
  TimeInOut: "",
  Reason: "",
  FileAttachment: "",
  EmployeeName: "",
  UploadedFile: "",
};

export const useNewMissedLogForm = () =>
  useForm<FilingRequestMLI>({
    mode: "uncontrolled",
    initialValues: filingRequestMLValues,
    validate: baseValidate,
  });

export const useEditMissedLogForm = (initialValues?: FilingRequestMLI) =>
  useForm<FilingRequestMLI>({
    mode: "uncontrolled",
    initialValues: { ...filingRequestMLValues, ...initialValues! },
    validate: baseValidate,
  });

export const useFilingOnBehalfForm = () =>
  useForm<FilingRequestMLI & { ForEmployeeId: number; LogTime: string }>({
    mode: "uncontrolled",
    initialValues: { ...filingRequestMLValues, ForEmployeeId: 0, LogTime: "" },
    validate: {
      ...baseValidate,
      ForEmployeeId: (value: number) => (value === 0 ? "Employee Name is required." : null),
    },
  });

export const baseValidate: FormValidateInput<FilingRequestMLI> = {
  DateFiled: (value) => {
    if (value === null || value === "") return "Missed Log Date is required.";
    return null;
  },
  LogType: {
    Id: (value) => {
      if (value === 0) return "Log Type is required.";
      return null;
    },
  },
  TimeInOut: (value) => {
    if (value === "") return "Log Time is required.";
    return null;
  },

  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,
};
