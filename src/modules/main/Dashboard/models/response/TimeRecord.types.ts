export interface ITimeRecordResponse {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  timeRecords: ISource[];
  dateRequested: string;
}

interface ISource {
  date: string;
  source: string;
}
