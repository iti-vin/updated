import { FormValidateInput, useForm } from "@mantine/form";
import { useValidate } from "../useValidation";

export interface CTORequest {
  DateFiled: { DateFrom: string | null; DateTo: string | null };
  LeaveOption: { Id: number; Name: string; Type: string; Amount: number | string };
  ReferenceNo: string;
  Reason: string;
  FileAttachment?: File[];
  Offsets: Offsets[];
  // Edit Request
  UploadedFile?: File[];
  Id?: number;
  Guid?: string;
  DocumentNo?: string;
  EmployeeId?: number;
  EmployeeCode?: string;
  EmployeeName?: string;
  CompanyId?: number;
  BranchId?: number;
  DepartmentId?: number;
  FilingStatusId?: number;
  FilingStatus?: string;
  DateTransaction?: string;
  LeaveParameter?: { Id: number; Code: string; Name: string };
}

export const ctoRequestValues: CTORequest = {
  DateFiled: { DateFrom: null, DateTo: null },
  LeaveOption: { Id: 0, Name: "", Type: "", Amount: 0 },
  ReferenceNo: "",
  Reason: "",
  FileAttachment: undefined,
  Offsets: [],
  // Edit Request
  FilingStatusId: 0,
  FilingStatus: "",
  DateTransaction: "",
  LeaveParameter: { Id: 0, Code: "", Name: "" },
  UploadedFile: undefined,
  Id: 0,
  Guid: "",
  DocumentNo: "",
  EmployeeId: 0,
  EmployeeCode: "",
  EmployeeName: "",
  CompanyId: 0,
  BranchId: 0,
  DepartmentId: 0,
};

interface Offsets {
  Id: number;
  DocumentNo: string;
  Used: number;
  Amount: number;
  DateExpiry?: string;
}

export const useNewRequestCTOForm = () =>
  useForm<CTORequest>({
    initialValues: {
      DateFiled: { DateFrom: null, DateTo: null },
      LeaveOption: { Id: 0, Name: "", Type: "", Amount: 0 },
      ReferenceNo: "",
      Reason: "",
      FileAttachment: undefined,
      Offsets: [],
    },
    validate: baseValidate,
  });

export const useEditRequestCTOForm = () =>
  useForm<CTORequest>({
    mode: "uncontrolled",
    initialValues: ctoRequestValues,
    validate: baseValidate,
  });

export const useFilingOnBehalfForm = () =>
  useForm<CTORequest & { ForEmployeeId: number }>({
    initialValues: {
      ForEmployeeId: 0,
      DateFiled: { DateFrom: null, DateTo: null },
      LeaveOption: { Id: 0, Name: "", Type: "", Amount: 0 },
      ReferenceNo: "",
      Reason: "",
      FileAttachment: undefined,
      Offsets: [],
    },
    validate: { ...baseValidate, ForEmployeeId: (value) => (value ? null : "Employee is required") },
  });

export const baseValidate: FormValidateInput<CTORequest> = {
  DateFiled: {
    DateFrom: (value, values) => {
      if (value === null || value === "") return "Start date is required";
      if (value > values.DateFiled.DateTo!) return "Start date must be before End date";
      return null;
    },
    DateTo: (value, values) => {
      if (value === null || value === "") return "End date is required";
      if (value < values.DateFiled.DateFrom!) return "End date must be after Start date";
      return null;
    },
  },
  LeaveOption: (value) => {
    if (value.Id === 0) return "Leave Option is required";
    return null;
  },

  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,
};
