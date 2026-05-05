import { LookUpResponse, LookUpResponseValues, Response } from "@shared/assets/types/Global";

export interface ProcessTkResponse extends Response {
  items: ProcessTkItems[];
}

export interface CutOff {
  id: number;
  name: string;
  dateFrom: string;
  dateTo: string;
  datePayoutSchedule: string;
  paymentFrequency: LookUpResponse;
  period: LookUpResponse;
}
export interface ProcessTkItems {
  id: number;
  guid: string;
  companyId: number;
  cutOff: CutOff;
  payrollGroup: LookUpResponse;
  filingStatus: LookUpResponse;
  documentNo: string;
  dateTransaction: string;
  datePosted: string;
  isPosted: boolean;
  logAttachment: string;
  remarks: string;
}

export const CutoffValues: CutOff = {
  id: 0,
  name: "",
  dateFrom: "",
  dateTo: "",
  datePayoutSchedule: "",
  paymentFrequency: LookUpResponseValues,
  period: LookUpResponseValues,
};
export const ProcessTkItemsValues: ProcessTkItems = {
  id: 0,
  guid: "",
  companyId: 0,
  cutOff: CutoffValues,
  payrollGroup: LookUpResponseValues,
  filingStatus: LookUpResponseValues,
  documentNo: "",
  dateTransaction: "",
  datePosted: "",
  isPosted: false,
  logAttachment: "",
  remarks: "",
};
export const ProcessTkResponseValues: ProcessTkResponse = {
  items: [ProcessTkItemsValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};
