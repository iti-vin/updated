import { FormValidateInput, useForm } from "@mantine/form";
import { useValidate } from "../useValidation";

export interface FilingRequestLeave {
  DateFiled: { DateFrom: string; DateTo: string };
  LeaveParameter: { Id: number; Code: string; Name: string };
  LeaveOption: {
    Id: number;
    Name: string;
    Type: string;
    Amount: string;
  };
  Reason: string;
  ReferenceNo: string;
  FileAttachment?: File[];
  UploadedFile?: File[];

  ForEmployeeId?: number;
}

export const filingRequestLeave: FilingRequestLeave = {
  DateFiled: { DateFrom: "", DateTo: "" },
  LeaveParameter: { Id: 0, Code: "", Name: "" },
  LeaveOption: { Id: 0, Name: "", Type: "", Amount: "" },
  Reason: "",
  ReferenceNo: "",
};

export const useNewRequestLeaveForm = () =>
  useForm<FilingRequestLeave>({
    mode: "uncontrolled",
    initialValues: filingRequestLeave,
    validate: baseValidate,
  });

export const useEditRequestLeaveForm = () =>
  useForm<FilingRequestLeave>({
    mode: "uncontrolled",
    initialValues: filingRequestLeave,
    validate: {
      ...editValidate,
    },
  });

export const useOnBehalfLeaveForm = () =>
  useForm<FilingRequestLeave>({
    mode: "uncontrolled",
    initialValues: filingRequestLeave,
    validate: { ...baseValidate, ForEmployeeId: (value) => (value ? null : "Employee is required.") },
  });

export const baseValidate: FormValidateInput<FilingRequestLeave> = {
  DateFiled: {
    DateFrom: (value, values) => {
      if (value === null || value === "") return "Start date is required.";
      if (value > values.DateFiled.DateTo!) return "Start date must be before End date.";
      return null;
    },
    DateTo: (value, values) => {
      if (value === null || value === "") return "End date is required.";
      if (value < values.DateFiled.DateFrom!) return "End date must be after Start date.";
      return null;
    },
  },
  LeaveOption: (value) => {
    if (value.Id === 0) return "Leave Option is required.";
    return null;
  },
  LeaveParameter: (value) => {
    if (value.Id === 0) return "Leave Type is required.";
    return null;
  },

  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,
};
const { FileAttachment, ...restValidate } = baseValidate;

export const editValidate: FormValidateInput<FilingRequestLeave> = {
  ...restValidate,
  FileAttachment,
};
