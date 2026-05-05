import { DataTableSortStatus } from "mantine-datatable";

export enum FilingStatus {
  Approved = "Approved",
  Cancelled = "Cancelled",
  Reviewed = "Reviewed",
  Filed = "Filed",
  Posted = "Posted",
}

export enum Tabs {
  List = "List",
  Review = "Review",
  Approve = "Approve",
}

export type DateRangeType = {
  dateFrom: string;
  dateTo: string;
  dateTime?: string;
};

export type LookUpResponse = {
  id: number;
  name: string;
  code?: string;
  description?: string;
};

export const DateRangeTypeValues = {
  dateFrom: "",
  dateTo: "",
};

export const LookUpResponseValues = {
  id: 0,
  name: "",
  code: "",
  description: "",
};

export const statusColors = [
  { status: "Reviewed", color: "#FF7800" },
  { status: "Endorsed", color: "#FF7800" },
  { status: "Approved", color: "#1E8449" },
  { status: "Cancelled", color: "#FF4B34" },
  { status: "Filed", color: "#9B51E0" },
  { status: "Posted", color: "#70afeeff" },
  { status: "Open", color: "#1E8449" },
  { status: "Closed", color: "gray" },
  { status: "Completed", color: "#FFA500" },
  { status: "Regenerate", color: "#00C3CA" },
  { status: "Active", color: "#1E8449" },
  { status: "Failed", color: "#9d0303ff" },
  { status: "Probationary", color: "#9B51E0" },
  { status: "Regular", color: "#1E8449" },
  { status: "Pending Release", color: "#9B51E0" },
  { status: "Pending", color: "#9B51E0" },
  { status: "Inactive", color: "#EBEBE4 " },
  { status: "On Hold", color: "#FF4B34" },
  { status: "Released", color: "#559CDA" },
  { status: "Probationary", color: "var(--dark-violet)" },
  { status: "Regular", color: "var(--dark-green)" },
  { status: "Contractual", color: "var(--primary-blue)" },
  { status: "Resigned", color: "var(--red)" },
  { status: "Partially Posted", color: "#70afeeff" },
  { status: "Regular Day", color: "#e5cf4f" },
  { status: "Holiday", color: "#ff8080" },
  { status: "Legal Holiday", color: "#ff8080" },
  { status: "Special Holiday", color: "#ff8080" },
  {
    status: "Special Holiday Rest Day",
    color: "linear-gradient(to right, #7e7e7e, #947e7e, #a97f7f, #bf7f7f, #d47f7f, #ea8080, #ff8080)",
  },
  {
    status: "Legal Holiday Rest Day",
    color: "linear-gradient(to right, #7e7e7e, #947e7e, #a97f7f, #bf7f7f, #d47f7f, #ea8080, #ff8080)",
  },
];

export interface Tab {
  index: number;
  path: string;
  label: string;
}

export interface Response {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export const ResponseValues: Response = {
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};
export interface ResponseItem {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  dateTransaction: string;
}

export const ResponseItemValues: ResponseItem = {
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  dateTransaction: "",
};

export enum PanelNavList {
  Request = "REQUEST",
  Reviewal = "REVIEWAL",
  Approval = "APPROVAL",
  Filings = "FILINGS",
}

export type Panel = "FILINGS" | "REQUEST" | "REVIEWAL" | "APPROVAL";

export interface Batch {
  filings: BatchFilings[];
}
interface BatchFilings {
  recordId: number;
  employeeId: number;
  companyId: number;
  documentNo: string;
  editLog: string;
}

export interface AddedTypeForEditI {
  FilingStatusId?: number;
  FilingStatus?: string;
  DateTransaction?: string;
  LeaveParameter?: { Id: number; Code: string; Name: string };
  UploadedFile?: string;
  Id?: number;
  Guid?: string;
  DocumentNo?: string;
  EmployeeId?: number;
  EmployeeCode?: string;
  EmployeeName?: string;
  CompanyId?: number;
  BranchId?: number;
  DepartmentId?: number;
}

export const AddedTypeForEditValues: AddedTypeForEditI = {
  FilingStatusId: 0,
  FilingStatus: "",
  DateTransaction: "",
  LeaveParameter: { Id: 0, Code: "", Name: "" },
  UploadedFile: "",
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
export interface CutOff {
  id: number;
  name: string;
  dateRange: DateRangeType;
  period: LookUpResponse;
  paymentFrequency: LookUpResponse;
  datePayoutSchedule: string;
  payrollGroup?: LookUpResponse;
}

export const CutOffValues: CutOff = {
  id: 0,
  name: "",
  dateRange: DateRangeTypeValues,
  period: LookUpResponseValues,
  paymentFrequency: LookUpResponseValues,
  datePayoutSchedule: "",
  payrollGroup: LookUpResponseValues,
};

export interface MutationProps<T = unknown> {
  onSuccess?: (data?: T) => void;
  id?: number;
  formData: FormData;
}
export interface PageSortingState<T = unknown> {
  sortBy: string;
  ascDesc: boolean;
  sortStatus: DataTableSortStatus<T>;
}

export enum TabName {
  REQUEST = "request",
  REVIEWAL = "reviewal",
  APPROVAL = "approval",
  FILLINGS = "filings",
}

export const BatchStatus = {
  Success: "success",
  Partial: "partial",
  Failed: "failed",
} as const;

export type BatchStatus = (typeof BatchStatus)[keyof typeof BatchStatus];

export enum PaymentFrequencyName {
  SemiMonthly = "Semi-Monthly",
  Monthly = "Monthly",
}
