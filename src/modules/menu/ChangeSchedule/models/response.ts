/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { DateRangeType, LookUpResponse, Response, ResponseItem } from "@shared/assets/types/Global";

export interface ChangeSchedule extends Response {
  items: CosItems[];
}

export interface CosItems extends ResponseItem {
  filing: Filings;
  editLog: string | null;
}

export interface Filings {
  id: number;
  guid: string;
  requested: Requested;
  referenceNo: string;
  documentNo: string;
  dateFiled: DateRangeType;
  dateTransaction: string;
  filingStatus: LookUpResponse;
  cancelledBy: (LookUpResponse & { date: string }) | null;
  reviewedBy: (LookUpResponse & { date: string }) | null;
  approvedBy: (LookUpResponse & { date: string }) | null;
  reason: string;
  fileAttachment: string;
}

interface Requested extends LookUpResponse {
  isRestDay: boolean;
}

export interface Schedules {
  items: [
    {
      id: number;
      code: string;
      guid: string;
      name: string;
      description: string;
      timeIn: string;
      timeOut: string;
      breakIn: string;
      breakOut: string;
      shiftType: {
        id: number;
        name: string;
      };
      shiftHours: number;
      isRestDay: boolean;
    }
  ];
}
