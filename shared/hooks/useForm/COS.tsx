import { FormValidateInput, useForm } from "@mantine/form";
import fieldErrorData from "@shared/assets/data/error-messages.json";
import { useValidate } from "../useValidation";

export interface CosFormRequest {
  DateFiled: { DateFrom: string | null; DateTo: string | null };
  Requested: {
    Id: number;
    Name: string;
    IsRestDay: boolean;
  };
  ReferenceNo: string;
  Reason: string;
  FileAttachment?: File[];

  EmployeeName?: string;
  ForEmployeeId?: number;
  LogTime?: string;
  UploadedFile?: File[];
}

export const CosFormRequestValues: CosFormRequest = {
  DateFiled: { DateFrom: null, DateTo: null },
  Requested: {
    Id: 0,
    Name: "",
    IsRestDay: false,
  },
  ReferenceNo: "",
  Reason: "",
  FileAttachment: undefined,
  EmployeeName: "",
  ForEmployeeId: 0,
  UploadedFile: undefined,
  LogTime: "",
};

export const useNewRequestFormCOS = () => {
  return useForm<CosFormRequest>({
    mode: "uncontrolled",
    initialValues: CosFormRequestValues,
    validate: baseValidate,
  });
};

export const useEditRequestForm = (initialValues?: CosFormRequest) => {
  return useForm<CosFormRequest>({
    mode: "uncontrolled",
    initialValues: { ...CosFormRequestValues, ...initialValues! },
    validate: baseValidate,
  });
};

export const useOnBehalfFormCOS = () => {
  return useForm<CosFormRequest & { ForEmployeeId: number; LogTime: string }>({
    mode: "uncontrolled",
    initialValues: { ...CosFormRequestValues, ForEmployeeId: 0, LogTime: "" },
    validate: {
      ...baseValidate,
      ForEmployeeId: (value: number) => (value === 0 ? fieldErrorData.fieldErrorMessage.employee.required : null),
    },
  });
};

export const baseValidate: FormValidateInput<CosFormRequest> = {
  DateFiled: {
    DateFrom: (value, values) => {
      const fieldError = fieldErrorData.fieldErrorMessage.dateFrom;
      if (!value) return fieldError.required;
      if (values?.DateFiled.DateTo && value > values.DateFiled.DateTo) return fieldError.description;
      return null;
    },

    DateTo: (value, values) => {
      const fieldError = fieldErrorData.fieldErrorMessage.dateTo;
      if (!value) return fieldError.required;
      if (values?.DateFiled.DateFrom && value < values.DateFiled.DateFrom) return fieldError.description;
      return null;
    },
  },

  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,

  Requested: {
    Id: (value) => {
      if (!value) return fieldErrorData.fieldErrorMessage.requestedSchedule.required;
      return null;
    },
  },
};
