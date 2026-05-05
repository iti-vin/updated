import { FormValidateInput, useForm } from "@mantine/form";
import errorData from "@shared/assets/data/error-messages.json";
import { useValidate } from "../useValidation";

export interface FilingRequestOB {
  LocationId: number;
  Location: string;
  LocationBranchId: number | undefined;
  LocationBranch: string | undefined;
  DateFrom: string | null;
  DateTo: string | null;
  TimeIn: string;
  TimeOut: string;
  Reason: string;
  FileAttachment?: File[];
  UploadedFile?: File[];
  ReferenceNo?: string | null;
}

export const filingRequestOBValues: FilingRequestOB = {
  LocationId: 0,
  Location: "",
  LocationBranchId: 0,
  LocationBranch: "",
  DateFrom: null,
  DateTo: null,
  TimeIn: "",
  TimeOut: "",
  Reason: "",
  FileAttachment: undefined,
  UploadedFile: undefined,
  ReferenceNo: null,
};

export const useNewRequestOBForm = () => {
  return useForm<FilingRequestOB>({
    mode: "uncontrolled",
    initialValues: filingRequestOBValues,
    validate: baseValidate,
  });
};

export const useEditRequestOBForm = (initialValues?: FilingRequestOB) => {
  return useForm<FilingRequestOB>({
    mode: "uncontrolled",
    initialValues: { ...filingRequestOBValues, ...initialValues },
    validate: editValidate,
  });
};

export const useFilingOnBehalfOBForm = () => {
  return useForm<FilingRequestOB & { ForEmployeeId: number }>({
    mode: "uncontrolled",
    initialValues: { ...filingRequestOBValues, ForEmployeeId: 0 },
    validate: {
      ...baseValidate,
      ForEmployeeId: (value) => {
        if (value === 0) return "Employee Name is required.";
        return null;
      },
    },
  });
};

export const baseValidate: FormValidateInput<FilingRequestOB> = {
  DateFrom: (value, values) => {
    const fieldError = errorData.fieldErrorMessage.dateFrom;

    if (!value) return fieldError.required;
    if (values?.DateFrom && value > values?.DateTo!) return fieldError.description;
    return null;
  },
  DateTo: (value, values) => {
    const fieldError = errorData.fieldErrorMessage.dateTo;
    if (!value) return fieldError.required;

    if (values?.DateFrom && value < values.DateFrom) return fieldError.description;
    return null;
  },
  TimeIn: (value) => {
    if (!value) return "Time In is required.";
    return null;
  },
  TimeOut: (value) => {
    if (!value) return "Time Out is required.";
    return null;
  },

  LocationId: (value) => {
    if (value === 0) return "Location is required.";
    return null;
  },

  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,
};

const { FileAttachment, ...restValidate } = baseValidate;

export const editValidate: FormValidateInput<FilingRequestOB> = {
  ...restValidate,
};
