import { UserItems } from "../models/response/users";
export const UserValues: UserItems = {
  id: 0,
  guid: "",

  company: {
    id: 0,
    code: "",
    name: "",
  },

  branchId: 0,
  departmentId: 0,

  userInformation: {
    id: 0,
    code: "",
    name: "",
    firstName: "",
    middleName: "",
    lastName: "",
    username: "",
    emailAddress: "",
    isAdministrator: false,
  },

  accessRight: {
    userGroup: {
      id: 0,
      code: "",
      name: "",
    },
    payrollGroup: {
      id: 0,
      code: "",
      name: "",
    },
  },

  permission: {
    allowMobileLogin: false,
    allowViewSalary: false,
    allowTimekeepingVerification: false,
    allowPayrollPosting: false,
  },

  companies: [],

  description: "",
  dateLastLogin: "",
  isActive: false,
};

export enum permissionKey {
  MobileLogin = "mobileLogin",
  ViewSalary = "viewSalary",
  TimeKeeping = "timeKeeping",
  PayrollPosting = "payrollPosting",
}

export const permissionsConfig = [
  { key: permissionKey.MobileLogin, label: "Allow Mobile Login" },
  { key: permissionKey.ViewSalary, label: "Allow View Salary" },
  { key: permissionKey.TimeKeeping, label: "Allow Timekeeping Verification" },
  { key: permissionKey.PayrollPosting, label: "Payroll Posting" },
];

export enum status {
  Active = "Active",
}

export const statusColor: Record<string, string> = {
  Pending: "#9B51E0",
  Active: "#1E8449",
  Inactive: "#EBEBE4",
};

export const payrollGroupData = [
  { value: "All", label: "All" },
  { value: "Non-confidential", label: "Non-confidential" },
  { value: "Confidential", label: "Confidential" },
];

export const passwordExpirationData = [
  { value: "0", label: "Never" },
  { value: "30", label: "30 Days" },
  { value: "180", label: "6 months" },
  { value: "365", label: "1 year" },
];
