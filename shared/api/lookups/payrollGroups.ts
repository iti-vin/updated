import apiService from "@/services/http";
import { Response } from "@shared/assets/types/Global";

export interface PayrollGroups extends Response {
  items: { id: number; code: string; guid: string; name: string; description: string }[];
}

export const payrollGroups: PayrollGroups = {
  items: [{ id: 1, code: "CON001", guid: "3B10FB86-12AC-478D-9145-D8610EF5100C", name: "Confi", description: "Confi" }],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 3,
};
export const fetchPayrollGroups = async () => {
  const response = await apiService.get<PayrollGroups>(`/maintenance/payroll-groups`);
  return response;
};
