export interface SchedulerSetupResponses {
  items: SchedulerSetupItems[];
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
  schedulerName: string;
}

export interface SchedulerSetupItems {
  id: number;
  code: string;
  employeeName: string;
  departmentName: string;
  designation: string;
  employeeList: EmployeeItem[];
  employeeCount: number;
  dateCreated: string;
  lastModified: string;
  createdBy: string;
  status: string;
}
