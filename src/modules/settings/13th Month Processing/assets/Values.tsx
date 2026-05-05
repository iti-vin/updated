import { ThirteenthMonthtems } from "../models/response/13thMonth";

export const ThirteenthMonthValues: ThirteenthMonthtems = {
  id: 0,
  documentNo: "",
  group: "",
  coverageDate: { DateFrom: "", DateTo: "" },
  releaseDate: "",
  policy: "",
  absences: false,
  undertime: false,
  tardiness: false,
  datePosted: "",
  transactionDate: "",
  createdBy: "",
  remarks: "",
  status: "",
};

export const payrollGroupData = [
  { value: "All", label: "All" },
  { value: "Non-confidential", label: "Non-confidential" },
  { value: "Confidential", label: "Confidential" },
];

export const reportOptions = [
  { value: "All", label: "13th Month Pay Detailed Report" },
  { value: "Non-confidential", label: "13th Month Pay Detailed Report Grouped by Branch" },
  { value: "Confidential", label: "13th Month Pay Detailed Report Group by Division" },
];

export const dataTableStatuscolor: Record<string, string> = {
  Completed: "#FFA500",
  Posted: "#70afeeff",
  Failed: "#9d0303ff",
  Cancelled: "#E74C3C",
};

export const FILTER_OPTIONS = [
  { value: "Branch", label: "Branch" },
  { value: "Division", label: "Division" },
  { value: "Department", label: "Department" },
];

export interface LookUpItems {
  id: number;
  code?: string;
  guid?: string;
  name: string;
  description?: string;
}

export const LookUpItemsValues: LookUpItems = {
  id: 0,
  code: "",
  name: "",
  guid: "",
  description: "",
};

export interface FilterRow {
  id: number;
  filterBy: string;
  filterValue: string[];
  // filterValue: string;
}

export type FilterKey = "branch" | "division" | "department";
