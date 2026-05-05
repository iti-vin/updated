import { ApprovalSetupItems } from "../models/response/approvalSetup";

export const ApprovalSetupValues: ApprovalSetupItems = {
  id: 0,
  code: "",
  employeeName: "",
  departmentName: "",
  designation: "",
  roleType: "",
  employeeList: [],
  employeeCount: 0,
  dateCreated: "",
  lastModified: "",
  createdBy: "",
  status: "",
};

export enum roleType {
  Reviewer = "Reviewer",
  Approver = "Approver",
}
export const PAGE_SIZES = [15, 30, 50];
