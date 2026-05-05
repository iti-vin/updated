import { LookUpResponseValues } from "@shared/assets/types/Global";
import { ExistingDocument, Filing, LoanFiling, LoanFilingItems } from "../../models/response/loanFiling";

export const ExistingDocumentValues: ExistingDocument = {
  id: 0,
  documentNo: "",
};

export const FilingValues: Filing = {
  id: 0,
  guid: "",
  loanClassification: LookUpResponseValues,
  loanSource: LookUpResponseValues,
  loanType: LookUpResponseValues,
  cycle: LookUpResponseValues,
  disbursedAmount: 0,
  loanAmount: 0,
  terms: 0,
  perMonth: 0,
  perCutOff: 0,
  totalAmount: 0,
  balance: 0,
  dateGranted: "",
  dateFirstGranted: "",
  documentNo: "",
  existingDocument: ExistingDocumentValues,
  filingStatus: LookUpResponseValues,
  referenceNo: "",
  reason: "",
  description: "",
  dateTransaction: "",
  paymentHistory: [],
  isActive: false,
};

export const Items: LoanFilingItems = {
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  filing: FilingValues,
};

export const LoanFilingValues: LoanFiling = {
  items: [],
  page: 1,
  pageSize: 10,
  pageCount: 0,
  total: 0,
};
