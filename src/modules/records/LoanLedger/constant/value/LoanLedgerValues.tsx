import { LookUpResponseValues } from "@shared/assets/types/Global";
import { Entries, LoanDetailsCols, LoanLedger } from "../../models/response/loanLedger";

export const EntriesValues: Entries = {
  id: 0,
  guid: "",
  loanClassification: [LookUpResponseValues],
  loanSource: [LookUpResponseValues],
  loanType: [LookUpResponseValues],
  filingStatus: [LookUpResponseValues],
  referenceDocumentNo: "",
  referenceNo: "",
  description: "",
  dateTransaction: "",
  totalLoanAmount: 0,
  balance: 0,
  payment: 0,
};

export const loanDetailsColsValues: LoanDetailsCols = {
  num: "",
  paymentDate: "",
  documentNo: "",
  principalId: "",
  payment: "",
  runningBalance: "",
  remarks: "",
};
export const LoanLedgerValues: LoanLedger = {
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  entries: EntriesValues,
  loanDetailsCols: loanDetailsColsValues,
};
