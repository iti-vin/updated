export interface EmployeeTimeRecordResponses {
  items: Items[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface Items {
  id: number;
  code: string;
  guid: string;
  date: string;
  emmployeeCode: number;
  logTime: string;
  logType: string;
  dateCreated: string;
  createdBy: string;
}
