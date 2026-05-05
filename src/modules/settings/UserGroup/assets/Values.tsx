import { UserGroupItems } from "../models/response/userGroup";

export const UserGroupValues: UserGroupItems = {
  id: 0,
  userGroupName: "",
  users: [],
  userCount: 0,
  description: "",
  moduleList: [],
  referenceGroup: "",
  dateCreated: "",
  lastModified: "",
  createdBy: "",
  status: "",
};

export enum Action {
  Create = "Create",
  Edit = "Edit",
  Cancel = "Remove",
  Print = "Print",
  FileOnBehalf = "FileOnBehalf",
}

export const groupData = [
  {
    id: 1,
    groupName: "Applications",
    modules: [
      {
        id: 101,
        moduleName: "Change of Schedule",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
      {
        id: 102,
        moduleName: "Leave",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
      {
        id: 103,
        moduleName: "Official Business",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
      {
        id: 104,
        moduleName: "Missed Log",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
      {
        id: 105,
        moduleName: "Overtime",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
      {
        id: 106,
        moduleName: "Offset",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
      {
        id: 107,
        moduleName: "CTO",
        groupId: 1,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print, Action.FileOnBehalf],
      },
    ],
  },
  {
    id: 2,
    groupName: "201 Files",
    modules: [
      { id: 201, moduleName: "Employee Management", groupId: 2, access: [Action.Create, Action.Edit] },
      { id: 202, moduleName: "Employee Benefits", groupId: 2, access: [Action.Create, Action.Edit] },
      { id: 203, moduleName: "Employee Movement", groupId: 2, access: [Action.Create, Action.Edit] },
    ],
  },
  {
    id: 3,
    groupName: "Timekeeping",
    modules: [
      { id: 301, moduleName: "Employee Time Record", groupId: 3, access: [Action.Create] },
      { id: 302, moduleName: "Leave Adjustments", groupId: 3, access: [Action.Create, Action.Edit, Action.Cancel] },
      {
        id: 303,
        moduleName: "Timekeeping Processing",
        groupId: 3,
        access: [Action.Create, Action.Edit, Action.Cancel],
      },
    ],
  },
  {
    id: 4,
    groupName: "Payroll",
    modules: [
      { id: 401, moduleName: "Income Deduction", groupId: 4, access: [Action.Create, Action.Edit, Action.Cancel] },
      {
        id: 402,
        moduleName: "13th Month Process",
        groupId: 4,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print],
      },
      {
        id: 403,
        moduleName: "Payroll Processing",
        groupId: 4,
        access: [Action.Create, Action.Edit, Action.Cancel, Action.Print],
      },
    ],
  },
  {
    id: 5,
    groupName: "Configurations",
    modules: [
      { id: 501, moduleName: "Holiday", groupId: 5, access: [Action.Create, Action.Edit] },
      { id: 502, moduleName: "Cutoff Period", groupId: 5, access: [Action.Create, Action.Edit] },
      { id: 503, moduleName: "Approval Setup", groupId: 5, access: [Action.Create, Action.Edit] },
      { id: 504, moduleName: "Scheduler Setup", groupId: 5, access: [Action.Create, Action.Edit] },
      { id: 505, moduleName: "Payroll Parameter", groupId: 5, access: [Action.Create, Action.Edit] },
    ],
  },
  {
    id: 6,
    groupName: "Security",
    modules: [
      { id: 601, moduleName: "Users", groupId: 6, access: [Action.Create, Action.Edit] },
      { id: 602, moduleName: "User Group", groupId: 6, access: [Action.Create, Action.Edit] },
    ],
  },
];
