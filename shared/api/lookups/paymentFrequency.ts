import apiService from "@/services/http";

export interface PaymentFrequency {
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

export const PaymentFrequencyValues: PaymentFrequency = {
  items: [ItemsValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

export const fetchPaymentFrequency = async (): Promise<PaymentFrequency> => {
  const response = await apiService.get<PaymentFrequency>("/maintenance/frequencies");
  return response;
};
