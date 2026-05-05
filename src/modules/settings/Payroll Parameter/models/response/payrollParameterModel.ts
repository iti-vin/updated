export interface PayrollParameterResponses {
  items: PayrollParameterItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface PayrollParameterItems {
  id: number;
  code: string;
  name: string;
  payrollItemList: PayrollItems[];
  dateCreated: string;
  createdBy: string;
  remarks: string;
  status: string;
}

export interface PayrollItems {
  id: number;
  code?: string;
  guid?: string;
  name: string;
  description?: string;
  rate: string;
  amount: number;
  period1: boolean;
  period2: boolean;
  sss: boolean;
  hdmf: boolean;
  phic: boolean;
  thmonth: boolean;
}

export interface PayrollItemsList {
  id: number;
  code: string;
  name: string;
  rate: string;
  amount: number;
  period1: boolean;
  period2: boolean;
  sss: boolean;
  hdmf: boolean;
  phic: boolean;
  thmonth: boolean;
}
