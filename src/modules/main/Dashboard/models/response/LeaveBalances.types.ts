export interface DashboardLeaveBalanceResponse {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  leaveBalances: LeaveBalanceItems[];
}
export interface LeaveBalanceItems {
  id: number;
  name: string;
  balance: number;
}
