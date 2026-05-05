import { Response } from "@shared/assets/types/Global";

export interface DisbursementResponse extends Response {
  items: PayrollDisbursementItems[];
}
export interface PayrollDisbursementItems {
  employeeCode: string;
  employeeName: string;
  amount: number;
  payDate: string;
  paymentMode: string;
  holdDate: string;
  holdReason: string;
  status: string;
}
export const PayrollDisbursementItemsValues: PayrollDisbursementItems = {
  employeeCode: "",
  employeeName: "",
  amount: 0,
  payDate: "",
  paymentMode: "",
  holdDate: "",
  holdReason: "",
  status: "",
};

export interface PayrollDisbursementResponse extends Response {
    items: PayrollDisbursementItems[];
  }