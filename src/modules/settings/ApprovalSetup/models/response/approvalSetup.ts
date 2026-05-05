export interface ApprovalSetupResponses {
  items: ApprovalSetupItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface EmployeeItem {
  id: number;
  employeeCode: string;
  employeeName: string;
  department: string;
  designation: string;
  reviewerName: string;
  approverName: string;
}

export interface ApprovalSetupItems {
  id: number;
  code: string;
  employeeName: string;
  departmentName: string;
  designation: string;
  roleType: string;
  employeeList: EmployeeItem[];
  employeeCount: number;
  dateCreated: string;
  lastModified: string;
  createdBy: string;
  status: string;
}
