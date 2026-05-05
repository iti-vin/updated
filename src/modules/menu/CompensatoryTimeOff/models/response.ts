// export interface CtoItems {
//   id: number;
//   code: string;
//   name: string;
//   companyId: number;
//   branchId: number;
//   departmentId: number;
//   filing: Filings;
//   dateTransaction: string;
// }

import {
  DateRangeType,
  DateRangeTypeValues,
  LookUpResponse,
  LookUpResponseValues,
  Response,
  ResponseItem,
} from "@shared/assets/types/Global";

export interface CTOResponse extends Response {
  items: CTOItems[];
}

export interface CTOItems extends ResponseItem {
  filing: CTOFilings;
  editLog: string;
}

export interface CTOFilings {
  id: number;
  guid: string;
  documentNo: string;
  dateFiled: DateRangeType;
  leaveParameter: LookUpResponse;
  leaveOption: LookUpResponse & { type: string; amount: string };
  numberOfDays: number;
  dateTransaction: string;
  filingStatus: LookUpResponse;
  referenceNo: string;
  reason: string;
  fileAttachment: string;
  approvedBy: (LookUpResponse & { date: string }) | null;
  cancelledBy: (LookUpResponse & { date: string }) | null;
  reviewedBy: (LookUpResponse & { date: string }) | null;
  offsets: [{ id: number; guid: string; documentNo: string; amount: number; used: number }];
}

export const CTOFilingsValues: CTOFilings = {
  id: 0,
  guid: "",
  documentNo: "",
  dateFiled: DateRangeTypeValues,
  leaveParameter: LookUpResponseValues,
  leaveOption: { id: 0, name: "", type: "", amount: "" },
  numberOfDays: 0,
  dateTransaction: "",
  filingStatus: LookUpResponseValues,
  referenceNo: "",
  reason: "",
  fileAttachment: "",
  approvedBy: null,
  cancelledBy: null,
  reviewedBy: null,
  offsets: [{ id: 0, guid: "", documentNo: "", amount: 0, used: 0 }],
};

export const CTOItemsValues: CTOItems = {
  filing: CTOFilingsValues,
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  dateTransaction: "",
  editLog: "",
};

export const CTOResponseValues: CTOResponse = {
  items: [CTOItemsValues],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};
