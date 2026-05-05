import {
  DateRangeType,
  DateRangeTypeValues,
  LookUpResponse,
  LookUpResponseValues,
  Response,
  ResponseItem,
} from "@shared/assets/types/Global";

/**
 * @interface   OffsetResponse
 */
export interface OffsetResponse extends Response {
  items: OffsetItems[];
}
export interface OffsetItems extends ResponseItem {
  filing: OffsetFilings;
  editLog: string | null;
}
export interface OffsetFilings {
  id: number;
  guid: string;
  dateFiled: string;
  shiftSchedule: ShiftSchedule;
  documentNo: string;
  actual: DateRangeType;
  requested: DateRangeType;
  dateTransaction: string;
  filingStatus: LookUpResponse;
  totalCredits: number;
  usedCredits: number;
  currentCredits: number;
  reason: string;
  referenceNo: string;
  fileAttachment: string;
  approvedBy: (LookUpResponse & { date: string }) | null;
  cancelledBy: (LookUpResponse & { date: string }) | null;
  reviewedBy: (LookUpResponse & { date: string }) | null;
  dateExpiry: string | null;
  hours: number;
  numOfhours: number;
}
interface ShiftSchedule extends LookUpResponse {
  date: string;
  timeIn: string;
  timeOut: string;
  breakTimeIn: string;
  breakTimeOut: string;
  isPremium: boolean;
  shiftType: string;
  shiftTypeId: number;
}

const ShiftScheduleValues: ShiftSchedule = {
  id: 0,
  name: "",
  date: "",
  timeIn: "",
  timeOut: "",
  breakTimeIn: "",
  breakTimeOut: "",
  isPremium: false,
  shiftType: "",
  shiftTypeId: 0,
};
const OffsetFilingsValue: OffsetFilings = {
  id: 0,
  guid: "",
  dateFiled: "",
  shiftSchedule: ShiftScheduleValues,
  documentNo: "",
  actual: DateRangeTypeValues,
  requested: DateRangeTypeValues,
  dateTransaction: "",
  filingStatus: LookUpResponseValues,
  totalCredits: 0,
  usedCredits: 0,
  currentCredits: 0,
  reason: "",
  referenceNo: "",
  fileAttachment: "",
  approvedBy: null,
  cancelledBy: null,
  reviewedBy: null,
  dateExpiry: null,
  hours: 0,
  numOfhours: 0,
};
export const OffsetItemsValue: OffsetItems = {
  filing: OffsetFilingsValue,
  id: 0,
  code: "",
  name: "",
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  dateTransaction: "",
  editLog: "",
};
export const OfficialBusinessValues: OffsetResponse = {
  items: [OffsetItemsValue],
  page: 0,
  pageSize: 0,
  pageCount: 0,
  total: 0,
};

// Interfaces
export interface SuggestedOffsetDate {
  items: SuggestedOffsetItem[];
  total: number;
}

export interface SuggestedOffsetItem {
  date: string;
  schedule: Schedule;
  shiftType: ShiftType;
  actual: DateRange;
  timeRecord: DateRange;
}

export interface Schedule {
  id: number;
  name: string;
  date: string;
  timeIn: string;
  timeOut: string;
  breakTimeIn: string;
  breakTimeOut: string;
  isPremium: boolean;
  shiftType:{ shiftType: string, shiftTypeId: number; }
}

export interface ShiftType {
  id: number;
  name: string;
}

export interface DateRange {
  dateFrom: string;
  dateTo: string;
}

export const suggestedOffsetDate: SuggestedOffsetDate = {
  items: [
    {
      date: "",
      schedule: {
        id: 0,
        name: "",
        date: "",
        timeIn: "",
        timeOut: "",
        breakTimeIn: "",
        breakTimeOut: "",
        isPremium: false,
        shiftType:{ shiftType: "" , shiftTypeId: 0, },
      },
      shiftType: {
        id: 0,
        name: "",
      },
      actual: {
        dateFrom: "",
        dateTo: "",
      },
      timeRecord: {
        dateFrom: "",
        dateTo: "",
      },
    },
  ],
  total: 0,
};
