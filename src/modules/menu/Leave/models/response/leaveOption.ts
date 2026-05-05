export interface LeaveOptionResponse {
  items: LeaveOptionItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface LeaveOptionItems {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
  amount: string;
}
