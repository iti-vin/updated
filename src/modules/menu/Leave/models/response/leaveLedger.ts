export interface LeaveLedgerResponse {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
  entries: [];
  dateTransaction: string;
}

export interface LeaveLedgerEntries {
  id: number;
  guid: string;
  leaveParameter: { id: number; name: string };
  dateTransaction: string;
  source: string;
  documentNo: string;
  debit: number;
  credit: number;
  particulars: string;
  businessYear: string;
}
