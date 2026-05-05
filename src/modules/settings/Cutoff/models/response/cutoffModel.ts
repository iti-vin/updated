export interface CutoffResponses {
  items: CutOffItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface CutOffItems {
  id: number;
  code: string;
  name: string;
  coverageDate: { DateFrom: string; DateTo: string };
  paymentFrequency: string;
  period: string;
  payrollGroup: string;
  payDate: string;
  dateCreated: string;
  createdBy: string;
  remarks: string;
  status: string;
}
