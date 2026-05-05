export interface ILeaveBalances {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  leaveBalances: ILeaveBalancesItem[];
}
interface ILeaveBalancesItem {
  id: number;
  name: string;
  balance: number;
}
