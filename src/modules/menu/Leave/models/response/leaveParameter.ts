export interface LeaveParameterResponse {
  items: LeaveParameterItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface LeaveParameterItems {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
}
