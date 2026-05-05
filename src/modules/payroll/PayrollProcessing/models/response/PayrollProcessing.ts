import {
  CutOff,
  CutOffValues,
  LookUpResponse,
  LookUpResponseValues,
  Response,
  ResponseItem,
  ResponseItemValues,
} from "@shared/assets/types/Global";

interface Timekeeping {
  id: number;
  documentNo: string;
  cutOff: CutOff;
}

const TimekeepingValues: Timekeeping = {
  id: 0,
  documentNo: "",
  cutOff: CutOffValues,
};

interface PayrollOption {
  applyRetroPay: boolean;
  applyLoan: boolean;
  applyIncomeAndDeduction: boolean;
  applyLeaveConversion: boolean;
  applyServiceCharge: boolean;
  applyNthMonth: boolean;
}

const PayrollOptionValues: PayrollOption = {
  applyRetroPay: false,
  applyLoan: false,
  applyIncomeAndDeduction: false,
  applyLeaveConversion: false,
  applyServiceCharge: false,
  applyNthMonth: false,
};

interface ServiceCharge {
  id: number;
  timekeepingId: number;
  documentNo: string;
  period: LookUpResponse;
  numberOfDays: number;
  perHourAmount: number;
  totalAmount: number;
  totalWorkHours: number;
}

const ServiceChargeValues: ServiceCharge = {
  id: 0,
  timekeepingId: 0,
  documentNo: "",
  period: LookUpResponseValues,
  numberOfDays: 0,
  perHourAmount: 0,
  totalAmount: 0,
  totalWorkHours: 0,
};

export interface PayrollProcessingItems extends ResponseItem {
  guid: string;
  documentNo: string;
  timekeeping: Timekeeping;
  payrollOption: PayrollOption;
  payrollGroup: LookUpResponse;
  serviceCharge: ServiceCharge;
  filingStatus: LookUpResponse;
  datePosted: string;
  remarks: string;
  isActive: boolean;
  isPosted: boolean;
}

export const PayrollProcessingItemsValues: PayrollProcessingItems = {
  guid: "",
  documentNo: "",
  timekeeping: TimekeepingValues,
  payrollOption: PayrollOptionValues,
  payrollGroup: LookUpResponseValues,
  serviceCharge: ServiceChargeValues,
  filingStatus: LookUpResponseValues,
  datePosted: "",
  remarks: "",
  isActive: false,
  isPosted: false,
  ...ResponseItemValues,
};

export interface PayrollProcessingResponse extends Response {
  items: PayrollProcessingItems[];
}
