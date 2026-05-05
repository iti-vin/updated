import { LookUpResponse } from "@shared/assets/types/Global";

export interface LoanLedger {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  entries: Entries;
  loanDetailsCols: LoanDetailsCols;
}
export interface LoanDetailsCols {
  num: string;
  paymentDate: string;
  documentNo: string;
  principalId: string;
  payment: string;
  runningBalance: string;
  remarks: string;
}
export interface Entries {
  id: number;
  guid: string;
  loanClassification: LookUpResponse[];
  loanSource: LookUpResponse[];
  loanType: LookUpResponse[];
  filingStatus: LookUpResponse[];
  referenceDocumentNo: string;
  referenceNo: string;
  description: string;
  dateTransaction: string;
  totalLoanAmount: number;
  balance: number;
  payment: number;
  DocumentNo?: string;
  DateFrom?: string;
}
