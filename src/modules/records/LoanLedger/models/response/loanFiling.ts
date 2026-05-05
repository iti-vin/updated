import { LookUpResponse } from "@shared/assets/types/Global";

export interface LoanFiling {
  items: LoanFilingItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
export interface LoanFilingItems {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  filing: Filing;
}
export interface Filing {
  id: number;
  guid: string;
  loanClassification: LookUpResponse;
  loanSource: LookUpResponse;
  loanType: LookUpResponse;
  cycle: LookUpResponse;
  disbursedAmount: number;
  loanAmount: number;
  terms: number;
  perMonth: number;
  perCutOff: number;
  totalAmount: number;
  balance: number;
  dateGranted: string;
  dateFirstGranted: string;
  documentNo: string;
  existingDocument: ExistingDocument;
  filingStatus: LookUpResponse;
  referenceNo: string;
  reason: string;
  description: string;
  dateTransaction: string;
  paymentHistory: [];
  isActive: boolean;
}

export interface ExistingDocument {
  id: number;
  documentNo: string;
}
