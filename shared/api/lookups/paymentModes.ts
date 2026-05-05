import apiService from "@/services/http";
import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";
import { PAYMENT_MODES_URL } from "./urls";

export interface PaymentModeResponse extends Response {
  items: PaymentModeItems[];
}

export interface PaymentModeItems extends LookUpResponse {
  guid: string;
}

export const paymentModeItemValues: PaymentModeItems = {
  guid: "",
  ...LookUpResponseValues,
};

export const paymentModeValues: PaymentModeResponse = {
  items: [paymentModeItemValues],
  ...ResponseValues,
};

export const fetchPaymentMode = async (
  page: number,
  pageSize?: number,
  filterType?: string,
  search?: string
): Promise<PaymentModeResponse> => {
  const params: Record<string, any> = {};
  if (page && page >= 1) params.Page = page;
  if (pageSize && pageSize > 0) params.PageSize = pageSize;
  if (filterType && search) {
    params[filterType] = search;
  }
  return await apiService.get<PaymentModeResponse>(PAYMENT_MODES_URL, { params });
};
