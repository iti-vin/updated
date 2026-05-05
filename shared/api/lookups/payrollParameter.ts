import apiService from "@/services/http";

export interface PayrollParameter {
  items: Items[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

interface Items {
  id: number;
  code: string;
  guid: string;
  name: string;
  description: string;
}

const ItemsValues: Items = {
  id: 0,
  code: "",
  guid: "",
  name: "",
  description: "",
};

export const PayrollParameterValues: PayrollParameter = {
  items: [ItemsValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

export const fetchPayrollParameter = async (): Promise<PayrollParameter> => {
  const response = await apiService.get<PayrollParameter>("/payroll-management/lookups/payroll-parameter");
  return response;
};
