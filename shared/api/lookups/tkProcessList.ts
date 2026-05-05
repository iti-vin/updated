import apiService from "@/services/http";
import {
  LookUpResponse,
  LookUpResponseValues,
  Response,
  ResponseItem,
  ResponseItemValues,
} from "@shared/assets/types/Global";
import { TK_PROCESS_LIST_URL } from "./urls";

export interface TKProcessListResponse extends Response {
  items: TKProcessListItems[];
}

export interface TKProcessListItems extends ResponseItem {
  guid: string;
  cutOff: CutOff;
  payrollGroup: LookUpResponse;
  filingStatus: LookUpResponse;
  documentNo: string;
  datePosted: string;
  isPosted: boolean;
  logAttachment: string;
  remarks: string;
}

interface CutOff {
  id: number;
  name: string;
  dateFrom: string;
  dateTo: string;
  datePayoutSchedule: string;
  paymentFrequency: LookUpResponse;
  period: LookUpResponse;
}

export const CutOffValues: CutOff = {
  id: 0,
  name: "",
  dateFrom: "",
  dateTo: "",
  datePayoutSchedule: "",
  paymentFrequency: LookUpResponseValues,
  period: LookUpResponseValues,
};
export const TKProcessListItemsValue: TKProcessListItems = {
  guid: "",
  cutOff: CutOffValues,
  payrollGroup: LookUpResponseValues,
  filingStatus: LookUpResponseValues,
  documentNo: "",
  datePosted: "",
  isPosted: false,
  logAttachment: "",
  remarks: "",
  ...ResponseItemValues,
};

export const fetchTkProcessList = async (
  page: number,
  filterType?: string,
  search?: string
): Promise<TKProcessListResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page;
  if (filterType && search) {
    params[filterType] = search;
  }

  return await apiService.get<TKProcessListResponse>(TK_PROCESS_LIST_URL, { params });
};
